import {
    collection,
    query,
    where,
    getDocs,
    addDoc,
    orderBy,
    Timestamp,
    limit,
    doc,
    updateDoc,
    increment
} from 'firebase/firestore';
import { db } from '../firebase';
import { RolePlayScript } from '../../types';

const SCRIPTS_COLLECTION = 'role_play_scripts';

export const RolePlayService = {
    /**
     * 역할극 대본 저장
     */
    async saveRolePlayScript(data: {
        studentId: string;
        character: string;
        situation: string;
        script: string;
        tokensEarned: number;
    }): Promise<void> {
        try {
            await addDoc(collection(db, SCRIPTS_COLLECTION), {
                ...data,
                likes: 0,
                createdAt: Timestamp.now()
            });
        } catch (error) {
            console.error('Error saving role play script:', error);
            throw error;
        }
    },

    /**
     * 내가 만든 대본 조회
     */
    async getMyScripts(studentId: string): Promise<RolePlayScript[]> {
        try {
            const q = query(
                collection(db, SCRIPTS_COLLECTION),
                where('studentId', '==', studentId),
                orderBy('createdAt', 'desc')
            );

            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                createdAt: doc.data().createdAt?.toDate()
            } as RolePlayScript));
        } catch (error) {
            console.error('Error fetching my scripts:', error);
            throw error;
        }
    },

    /**
     * 전체 공개 대본 조회 (최신순)
     */
    async getPublicScripts(limitCount = 20): Promise<RolePlayScript[]> {
        try {
            const q = query(
                collection(db, SCRIPTS_COLLECTION),
                orderBy('createdAt', 'desc'),
                limit(limitCount)
            );

            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                createdAt: doc.data().createdAt?.toDate()
            } as RolePlayScript));
        } catch (error) {
            console.error('Error fetching public scripts:', error);
            throw error;
        }
    },

    /**
     * 좋아요 추가
     */
    async likeScript(scriptId: string): Promise<void> {
        try {
            const scriptRef = doc(db, SCRIPTS_COLLECTION, scriptId);
            await updateDoc(scriptRef, {
                likes: increment(1)
            });
        } catch (error) {
            console.error('Error liking script:', error);
            throw error;
        }
    }
};
