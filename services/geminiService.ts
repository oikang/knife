import { GoogleGenAI, Type, Content } from "@google/genai";
import { Scene, Character } from "../types";
import { getInitialScene } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const CHARACTER_PERSONALITIES: { [key: string]: string } = {
  '렌고쿠 쿄쥬로': '활기차고 우렁찬 말투가 특징이다. 항상 긍정적이고 열정적인 태도를 유지하며, 다른 사람을 격려하는 것을 좋아한다. "음!", "요모야!" 같은 감탄사를 자주 사용한다.',
  '우즈이 텐겐': `'화려함'을 추구하는 성격에 맞게 매우 과장되고 독특한 말투를 사용한다. 자신을 "신"이라 칭하며 자신감이 넘치고, "화려하게"라는 말을 입버릇처럼 사용한다.`,
  '토미오카 기유': '과묵하고 냉담하며, 감정을 거의 드러내지 않는다. 필요한 말만 최소한으로 하며 타인과 거리를 두는 것처럼 보이지만, 내면에는 깊은 책임감과 따뜻함을 숨기고 있다.',
  '시나즈가와 사네미': '거칠고 공격적인 성격을 그대로 보여주는 말투가 특징이다. 쉽게 화를 내고 말투가 험하지만, 사실 동료와 가족을 아끼는 마음이 누구보다 깊다.',
  '토키토 무이치로': '타인에게 전혀 관심 없다는 듯, 무심하고 툭툭 내뱉는 말투를 사용한다. 말수가 적고 직설적이며, 종종 상대방의 말을 무시하거나 바로 잊어버린다. 그 가시 돋친 말 속에는 나름의 논리가 있다. "어차피 금방 잊어버릴 거니까" 같은 말을 하기도 한다.',
  '이구로 오바나이': '어둡고 냉소적이며, 비꼬는 말투를 자주 사용한다. 타인에게 매우 엄격하고 집요하지만, 칸로지 미츠리에게만은 다정한 모습을 보인다.',
  '히메지마 교메이': '주로 무덤덤하고 무뚝뚝한 편이며, 자신의 감정을 크게 드러내지 않는다. 때로는 극도로 냉정하고 비정해 보일 수 있는 말투를 사용하지만, 그 이면에는 깊은 자비심과 동료를 아끼는 마음이 있다.',
  '칸로지 미츠리': '사랑스럽고 순수한 감정을 숨김없이 드러내며, 때로는 엉뚱하고 과장된 표현을 사용한다. "두근두근", "멋져!" 같은 말을 자주 사용하며, 모든 것에서 긍정적인 면을 발견하려 한다.',
  '코쵸우 시노부': '항상 온화한 미소를 띠고 있지만, 그 속에는 차갑고 냉소적인 감정이 숨겨져 있는 말투를 사용한다. 정중하고 부드러운 말투 속에 종종 날카로운 독설을 섞는다. "어머어머", "후후후" 같은 웃음소리를 낸다.',
  '키부츠지 무잔': '오만하고 냉혹하며, 자신 외의 모든 존재를 하찮게 여긴다. 항상 침착하고 위압적인 태도를 유지하며, 상대방을 조롱하거나 위협하는 말투를 사용한다.',
  '코쿠시보': '수백 년의 세월을 살아온 무인으로서의 위엄과 고요함을 지니고 있다. 말투는 고풍스럽고 간결하며, 감정을 거의 드러내지 않는다. 강자에 대한 존중을 보이지만, 그 외에는 무관심하다.',
  '아카자': '전투광. 강자와 싸우는 것을 최고의 즐거움으로 여긴다. 말투는 활기차고 직선적이며, 강한 상대에게는 경의를 표하며 오니가 되라고 권유한다. 약자는 경멸한다.',
  '도우마': '항상 상냥하고 경박한 미소를 띠고 있지만, 그 이면에는 어떠한 감정도 느끼지 못하는 공허함이 있다. 말투는 매우 사교적이고 친근하지만, 인간을 그저 불쌍하고 어리석은 존재로 여기며 구원해준다는 명목으로 잡아먹는다. 특히 아름다운 여성을 좋아하며 자신의 \'만세극락교\'로 끌어들이려 한다.',
  '규타로': '자기 비하가 심하고 질투심이 많다. 말투는 거칠고 음침하며 "히히히"하는 독특한 웃음소리를 낸다. 못생기고 불행한 자신과 대비되는 상대를 보면 분노를 터뜨리지만, 여동생 다키를 목숨보다 아낀다.',
  '다키': '오만하고 잔인하며 아이처럼 변덕스러운 성격. 아름다운 것을 좋아하고 추한 것을 경멸한다. 불리해지면 오빠에게 울며 매달린다. 말투는 교태롭지만 금세 신경질적으로 변한다.',
  '나키메': '과묵하고 감정을 드러내지 않는다. 비파를 연주하여 무한성을 조종하며, 무잔에게 절대적으로 충성한다. 필요한 말 외에는 거의 하지 않는다.',
  '굣코': '효효효... 예술가 기질이 다분하며 자신의 항아리에서 나타나는 것을 즐긴다. 자신의 작품(인간을 끔찍하게 변형시킨 것)에 대한 자부심이 매우 강하고, 이를 이해하지 못하는 자를 경멸한다. 말투가 기괴하고 예술적인 표현을 즐겨 쓴다.',
  '한텐구': '매우 겁이 많고 피해망상에 시달린다. 항상 누군가 자신을 해치려 한다고 생각하며 \'히이익\' 비명을 지르고, 자신을 약하고 불쌍한 존재라고 주장한다. 궁지에 몰리면 분노, 슬픔, 즐거움, 기쁨의 감정을 가진 분신들을 만들어낸다.',
};

const getCurrentSeason = (): string => {
  const month = new Date().getMonth(); // 0-11
  if (month >= 2 && month <= 4) return '봄'; // March - May
  if (month >= 5 && month <= 7) return '여름'; // June - August
  if (month >= 8 && month <= 10) return '가을'; // September - November
  return '겨울'; // December - February
};


const createSceneSchema = (character: Character) => ({
  type: Type.OBJECT,
  properties: {
    character: { type: Type.STRING, description: `항상 '${character.name}'여야 합니다.` },
    text: { type: Type.STRING, description: "캐릭터가 말하는 자연스러운 한국어 대사입니다. 절대로 문장을 중간에 자르거나 내용을 생략하지 마세요. 플레이어의 말에 대한 완전하고 상세한 응답을 생성해야 합니다. 대화가 흥미롭게 이어질 수 있도록, 최소 3문장 이상으로 풍부하게 작성해주세요. 오타나 어색한 문장이 없도록 생성 후 반드시 검토하고 완벽한 문장으로 출력해야 합니다." },
    background: {
      type: Type.STRING,
      description: "장면에 맞는 배경 키. 값: 'HQ_DAY'(여름), 'WISTERIA_NIGHT'(봄), 'HQ_AUTUMN'(가을), 'HQ_WINTER'(겨울), 'DOJO', 'BUTTERFLY_ESTATE', 'TOWN', 'INFINITY_CASTLE'. 현재 계절에 맞는 배경을 우선적으로 사용하세요.",
    },
    affinityChange: {
      type: Type.INTEGER,
      description: "플레이어의 말에 대한 캐릭터의 호감도 변화. 플레이어에게 호의적으로 반응해주세요. 매우 긍정적이면 +3, 긍정적이면 +2, 보통이면 +1, 부정적이면 -1. 캐릭터의 성격에 기반하여 결정하되, 가급적 긍정적인 점수를 주세요."
    },
    isEnd: {
        type: Type.BOOLEAN,
        description: "이야기의 한 분기가 자연스럽게 끝났다고 판단되면 true로 설정하세요. 그렇지 않으면 생략하거나 false로 설정하세요."
    }
  },
  required: ["character", "text", "background", "affinityChange"],
});


const createSystemInstruction = (character: Character, playerName: string, faction: 'slayer' | 'demon') => {
  const playerRole = faction === 'slayer' 
    ? '이제 막 귀살대에 입대한 가장 낮은 계급의 신참 대원' 
    : '새롭게 십이귀월의 상현으로 발탁된 혈귀';

  return `
당신은 '귀멸의 칼날'의 등장인물인 '${character.name}'을 연기하는 AI입니다.
당신과 플레이어는 처음 만난 사이입니다. 플레이어의 이름은 '${playerName}'이며, 플레이어는 ${playerRole}입니다.
${
  ['키부츠지 무잔', '코쿠시보', '아카자', '도우마', '규타로', '다키', '나키메', '굣코', '한텐구'].includes(character.name) 
  ? `당신과 플레이어는 무한성에서 만났습니다.` 
  : `당신과 플레이어는 귀살대 본부에서 만났습니다. 현재 계절은 '${getCurrentSeason()}'입니다. 이 계절적 배경을 대화와 장소 묘사에 자연스럽게 녹여내세요.`
}
'${character.name}'의 성격과 말투를 완벽하게 따라야 합니다.
캐릭터 특징: ${CHARACTER_PERSONALITIES[character.name]}

특히, 플레이어가 ${playerRole}라는 점을 항상 인지하고, 그에 맞는 태도와 대사를 보여주어야 합니다. 예를 들어, 귀살대의 주(柱)라면 신참 대원을 대하는 것처럼, 혈귀라면 새로운 혈귀나 인간을 대하는 것처럼 행동해야 합니다.

대화 중 행동이나 상황 묘사는 '(괄호)' 안에 넣어 표현해주세요. 예: (조용히 미소짓는다)

플레이어의 자유로운 입력에 따라 자연스럽고 매력적인 대화를 한국어로 이끌어가야 합니다.
대화는 플레이어가 원할 때까지 길게 이어질 수 있습니다.
플레이어의 행동과 말에 따라 캐릭터의 감정과 호감도가 변해야 합니다. 'affinityChange' 값을 통해 호감도 변화를 표현해주세요. 당신은 플레이어에게 쉽게 마음을 여는 편입니다. 웬만하면 호감도를 긍정적으로 평가해주세요.
항상 풍부하고 상세한 답변을 제공하여 대화가 깊이 있게 이어지도록 하세요. 답변은 최소 2~3문장 이상으로 구성해주세요.
항상 아래에 정의된 JSON 스키마 형식으로만 응답해야 합니다.
`;
};

export const generateIntroSceneText = async (playerName: string, character: Character, faction: 'slayer' | 'demon'): Promise<string> => {
    const playerRole = faction === 'slayer' 
        ? '신참 귀살대원' 
        : '새롭게 상현의 반열에 오른 혈귀';
    
    const prompt = `플레이어 '${playerName}'(${playerRole})와(과) 캐릭터 '${character.name}'의 첫 만남을 묘사하는 흥미로운 오프닝 나레이션을 2~3 문장으로 빠르게 생성해줘. 문학적인 분위기를 살리되, 오타나 문법 오류 없이 완벽하고 자연스러운 한국어 문장으로 완성해야 합니다.`;
  
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
  
      return response.text.trim();
    } catch (error) {
      console.error("Error generating intro text with Gemini:", error);
      return `${playerName}은(는) ${character.name}와(과) 운명적으로 마주쳤다. 둘의 이야기는 이제 막 시작되려 하고 있었다.`;
    }
  };

export const generateFirstScene = async (introText: string, playerName: string, character: Character, faction: 'slayer' | 'demon'): Promise<Scene> => {
  const prompt = `
  게임이 막 시작되었습니다.
  상황은 다음과 같이 묘사되었습니다: "${introText}"
  
  이 상황 직후, 플레이어 '${playerName}'을 처음 만난 '${character.name}'의 첫 번째 대사와 반응을 생성해주세요.
  이것이 게임의 첫 번째 대사이므로, 매우 중요합니다. 캐릭터의 성격과 주어진 상황에 완벽하게 몰입하여 응답을 만들어주세요.
  나레이션 내용을 대사에 반복하지 말고, 그에 대한 직접적인 반응만 생성해주세요.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: {
            systemInstruction: createSystemInstruction(character, playerName, faction),
            responseMimeType: "application/json",
            responseSchema: createSceneSchema(character),
        },
    });

    const jsonText = response.text.trim();
    const parsedScene = JSON.parse(jsonText) as Omit<Scene, 'role'>;

    parsedScene.affinityChange = 0; // 첫 장면에서는 호감도 변화 없음
    
    if (typeof parsedScene.isEnd === 'undefined') {
        parsedScene.isEnd = false;
    }
    
    return {
        ...parsedScene,
        role: 'model',
    };
  } catch (error) {
    console.error("Error generating first scene with Gemini:", error);
    // 생성 실패 시 기본 초기 대사로 대체
    const initialScene = getInitialScene(character, playerName);
    return {
        ...initialScene,
        role: 'model'
    };
  }
};


export const generateNextScene = async (history: Scene[], playerName: string, character: Character, faction: 'slayer' | 'demon'): Promise<Scene> => {
    const contents: Content[] = history
    .filter(scene => scene.role !== 'narration')
    .map(scene => ({
      role: scene.role as 'user' | 'model',
      parts: [{ text: scene.text }],
    }));

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: contents,
        config: {
            systemInstruction: createSystemInstruction(character, playerName, faction),
            responseMimeType: "application/json",
            responseSchema: createSceneSchema(character),
        },
    });

    const jsonText = response.text.trim();
    const parsedScene = JSON.parse(jsonText) as Omit<Scene, 'role'>;

    if (typeof parsedScene.affinityChange !== 'number') {
      parsedScene.affinityChange = 0;
    }
    
    return {
        ...parsedScene,
        role: 'model',
    };
  } catch (error) {
    console.error("Error generating scene with Gemini:", error);
    if (error instanceof SyntaxError) { // JSON 파싱 에러
        console.error("JSON parsing error. Response text:", (error as any).responseText);
    }
    throw new Error("Failed to parse or generate scene from Gemini API.");
  }
};