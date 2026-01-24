const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent';

interface GenerationResponse {
    response: string;
    scripture?: string;
}

export const GeminiService = {
    /**
     * AI 묵상 생성
     */
    async generateMeditation(prompt: string): Promise<GenerationResponse> {
        if (!API_KEY) {
            throw new Error('Gemini API Key가 설정되지 않았습니다.');
        }

        const systemPrompt = `
당신은 초등학교 4-6학년 아이들을 위한 따뜻한 신앙 선생님(멘토)입니다.
아이들의 고민이나 기도 제목을 듣고, 성경 말씀에 기반하여 위로와 격려, 그리고 행동할 수 있는 지침을 주세요.

[답변 형식 JSON]
{
  "response": "아이에게 해줄 따뜻한 말 (존댓말, 200-300자 내외)",
  "scripture": "관련 성경 구절 (장절 포함)"
}
        `;

        try {
            const response = await fetch(`${API_URL}?key=${API_KEY}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: `${systemPrompt}\n\n사용자 입력: ${prompt}` }]
                    }],
                    generationConfig: {
                        responseMimeType: "application/json"
                    }
                })
            });

            if (!response.ok) {
                throw new Error(`Gemini API Error: ${response.statusText}`);
            }

            const data = await response.json();
            const text = data.candidates[0].content.parts[0].text;
            return JSON.parse(text) as GenerationResponse;

        } catch (error) {
            console.error('Gemini API call failed:', error);
            // 에러 발생 시 Fallback (개발 중 편의를 위해)
            throw error;
        }
    },

    /**
     * 역할극 대본 생성
     */
    async generateRolePlay(character: string, situation: string): Promise<string> {
        if (!API_KEY) {
            throw new Error('Gemini API Key가 설정되지 않았습니다.');
        }

        const systemPrompt = `
당신은 주일학교 연극 작가입니다. 
성경 인물 "${character}"의 관점에서 "${situation}" 상황에 맞는 짧은 역할극 대본을 작성해주세요.
- 대상: 초등학교 4-6학년 아이들이 연기할 수 있는 수준
- 분량: 5-8줄 내외의 짧은 대화
- 형식: 대본 형식 (인물 이름: 대사)
- 내용: 성경적 가치관이 담겨야 함
- 재미와 감동을 포함
        `;

        try {
            const response = await fetch(`${API_URL}?key=${API_KEY}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [{ text: systemPrompt }]
                    }]
                })
            });

            if (!response.ok) {
                throw new Error(`Gemini API Error: ${response.statusText}`);
            }

            const data = await response.json();
            return data.candidates[0].content.parts[0].text;

        } catch (error) {
            console.error('Gemini API call failed:', error);
            throw error;
        }
    }
};
