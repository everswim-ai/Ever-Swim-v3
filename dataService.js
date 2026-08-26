// EverSwim 데이터 통로
// 현재 AI 코치 기능은 Netlify Function을 사용합니다.
// Supabase 데이터 기능은 이후 이 파일에 연결합니다.

const DataService = {
  /**
   * EverSwim 코치 AI에게 질문을 보냅니다.
   * @param {string} question 회원이 입력한 질문
   * @returns {Promise<object>} AI 답변 데이터
   */
  async askCoach(question) {
    const cleanQuestion = String(question || "").trim();

    if (!cleanQuestion) {
      throw new Error("질문을 입력해 주세요.");
    }

    const response = await fetch("/.netlify/functions/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question: cleanQuestion,
      }),
    });

    let data;

    try {
      data = await response.json();
    } catch (error) {
      throw new Error("서버 응답을 읽지 못했습니다.");
    }

    if (!response.ok) {
      throw new Error(
        data?.error ||
        data?.message ||
        "EverSwim AI 서버 연결에 실패했습니다."
      );
    }

    return data;
  },
};

window.DataService = DataService;