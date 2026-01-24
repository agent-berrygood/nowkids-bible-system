import {
    collection,
    query,
    where,
    getDocs,
    addDoc,
    orderBy,
    Timestamp,
    limit
} from 'firebase/firestore';
import { db } from '../firebase';
import { AIMeditationLog } from '../../types';

const LOGS_COLLECTION = 'ai_meditation_logs';

export const MeditationService = {
    /**
     * 묵상 기록 저장
     */
    async saveMeditationLog(data: {
        studentId: string;
        prompt: string;
        aiResponse: string;
        scripture?: string;
        tokensEarned: number;
    }): Promise<void> {
        try {
            await addDoc(collection(db, LOGS_COLLECTION), {
                ...data,
                createdAt: Timestamp.now()
            });
        } catch (error) {
            console.error('Error saving meditation log:', error);
            throw error;
        }
    },

    /**
     * 학생별 묵상 이력 조회
     */
    async getMeditationLogs(studentId: string): Promise<AIMeditationLog[]> {
        try {
            const q = query(
                collection(db, LOGS_COLLECTION),
                where('studentId', '==', studentId),
                orderBy('createdAt', 'desc')
            );

            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                createdAt: doc.data().createdAt?.toDate()
            } as AIMeditationLog));
        } catch (error) {
            console.error('Error fetching meditation logs:', error);
            throw error;
        }
    },

    /**
     * 오늘 묵상 여부 확인 (중복 묵상 방지용)
     */
    async getTodayMeditation(studentId: string): Promise<boolean> {
        try {
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            const q = query(
                collection(db, LOGS_COLLECTION),
                where('studentId', '==', studentId),
                where('createdAt', '>=', Timestamp.fromDate(today)),
                limit(1)
            );

            const querySnapshot = await getDocs(q);
            return !querySnapshot.empty;
        } catch (error) {
            console.error('Error checking today meditation:', error);
            return false;
        }
    }
};
