import {
    collection,
    getDocs,
    query,
    where,
    addDoc,
    Timestamp,
    orderBy,
    writeBatch,
    doc
} from 'firebase/firestore';
import { db } from '../firebase';
import { DailyDevotion, DayOfWeek } from '../../types';

const COLLECTION_NAME = 'daily_devotions';

export const DevotionService = {
    /**
     * 특정 날짜 범위의 묵상 목록을 가져옵니다.
     */
    async getDevotions(startDate: string, endDate: string): Promise<DailyDevotion[]> {
        try {
            const q = query(
                collection(db, COLLECTION_NAME),
                where('date', '>=', startDate),
                where('date', '<=', endDate),
                orderBy('date', 'asc')
            );

            const querySnapshot = await getDocs(q);
            return querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            } as DailyDevotion));
        } catch (error) {
            console.error('Error fetching devotions:', error);
            throw error;
        }
    },

    /**
     * 샘플 데이터를 초기화합니다. (개발용)
     */
    async seedDevotions(devotions: Omit<DailyDevotion, 'id' | 'createdAt' | 'updatedAt'>[]) {
        try {
            const batch = writeBatch(db);

            devotions.forEach((devotion) => {
                const docRef = doc(collection(db, COLLECTION_NAME));
                batch.set(docRef, {
                    ...devotion,
                    createdAt: Timestamp.now(),
                    updatedAt: Timestamp.now()
                });
            });

            await batch.commit();
            console.log('Devotions seeded successfully');
        } catch (error) {
            console.error('Error seeding devotions:', error);
            throw error;
        }
    }
};
