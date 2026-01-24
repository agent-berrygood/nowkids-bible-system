import {
    collection,
    doc,
    getDoc,
    getDocs,
    setDoc,
    updateDoc,
    query,
    where,
    orderBy,
    limit,
    increment,
    Timestamp,
    addDoc
} from 'firebase/firestore';
import { db } from '../firebase';
import { Student, TokenTransaction } from '../../types';

const STUDENTS_COLLECTION = 'students';
const TRANSACTIONS_COLLECTION = 'token_transactions';

export const StudentService = {
    /**
     * 학생 생성 (또는 기존 학생 반환)
     * 학년/반/이름 조합으로 ID를 생성하여 중복 방지
     */
    async createStudent(data: { name: string; grade: number; class: string }): Promise<Student> {
        try {
            // ID 생성 규칙: grade_class_name (예: 4_love_kim)
            // 공백 제거나 소문자화 등 정규화 필요
            const cleanClass = data.class === '믿음' ? 'faith' : data.class === '소망' ? 'hope' : 'love';
            const studentId = `${data.grade}_${cleanClass}_${data.name}`;
            const docRef = doc(db, STUDENTS_COLLECTION, studentId);

            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                // 이미 존재하면 해당 정보 반환
                const existingData = docSnap.data();
                return {
                    id: docSnap.id,
                    ...existingData,
                    createdAt: existingData.createdAt?.toDate()
                } as Student;
            }

            // 신규 생성
            const newStudent: Omit<Student, 'id'> = {
                name: data.name,
                grade: data.grade,
                class: data.class,
                totalTokens: 0,
                isActive: true,
                createdAt: new Date() // Firestore 변환 시 Timestamp로 자동 처리됨
            };

            await setDoc(docRef, {
                ...newStudent,
                createdAt: Timestamp.now()
            });

            return {
                id: studentId,
                ...newStudent
            };
        } catch (error) {
            console.error('Error creating student:', error);
            throw error;
        }
    },

    /**
     * 학생 정보 조회
     */
    async getStudent(studentId: string): Promise<Student | null> {
        try {
            const docRef = doc(db, STUDENTS_COLLECTION, studentId);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                const data = docSnap.data();
                return {
                    id: docSnap.id,
                    ...data,
                    createdAt: data.createdAt?.toDate()
                } as Student;
            }
            return null;
        } catch (error) {
            console.error('Error fetching student:', error);
            throw error;
        }
    },

    /**
     * 토큰 업데이트 및 거래 내역 기록
     */
    async updateTokens(
        studentId: string,
        amount: number,
        reason: string
    ): Promise<void> {
        try {
            const studentRef = doc(db, STUDENTS_COLLECTION, studentId);

            // 1. 학생 총 토큰 업데이트
            await updateDoc(studentRef, {
                totalTokens: increment(amount)
            });

            // 2. 거래 내역 기록
            await addDoc(collection(db, TRANSACTIONS_COLLECTION), {
                studentId,
                amount,
                type: amount > 0 ? 'earn' : 'spend',
                reason,
                createdAt: Timestamp.now()
            });

        } catch (error) {
            console.error('Error updating tokens:', error);
            throw error;
        }
    },

    /**
     * 토큰 거래 내역 조회
     */
    async getTokenHistory(studentId: string, limitCount = 20): Promise<TokenTransaction[]> {
        try {
            const q = query(
                collection(db, TRANSACTIONS_COLLECTION),
                where('studentId', '==', studentId),
                orderBy('createdAt', 'desc'),
                limit(limitCount)
            );

            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => {
                const data = doc.data();
                return {
                    id: doc.id,
                    ...data,
                    createdAt: data.createdAt?.toDate()
                } as TokenTransaction;
            });
        } catch (error) {
            console.error('Error fetching token history:', error);
            throw error;
        }
    }
};
