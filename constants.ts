

import { Scene, Character } from './types';

export const BACKGROUNDS: { [key: string]: string } = {
  HQ_DAY: 'https://i.pinimg.com/originals/3a/05/73/3a0573934f87739778734633e8a45f4f.jpg', // 여름
  HQ_AUTUMN: 'https://i.ytimg.com/vi/W4w_C5oAY-E/maxresdefault.jpg', // 가을
  HQ_WINTER: 'https://i.pinimg.com/originals/a7/67/6f/a7676fb32b781195152865774a38f72c.jpg', // 겨울
  WISTERIA_NIGHT: 'https://images.alphacoders.com/117/1178652.jpg', // 봄
  DOJO: 'https://i.pinimg.com/originals/4d/1b/27/4d1b27f05804561b0c968f3e58971f49.jpg',
  BUTTERFLY_ESTATE: 'https://i.pinimg.com/originals/fc/38/c0/fc38c032688f1c841103f1599813589c.jpg',
  TOWN: 'https://i.pinimg.com/originals/f3/d8/50/f3d850a1d355b252a1383ac9e16d4e84.jpg',
  INFINITY_CASTLE: 'https://i.ytimg.com/vi/Sp-401yC6oM/maxresdefault.jpg',
};

// 여자를 선택했을 때 공략 가능한 남자 캐릭터
export const MALE_CHARACTERS: Character[] = [
  {
    name:  '렌고쿠 쿄쥬로',
    gender: 'male',
    profileImage: 'https://i.namu.wiki/i/VE-sy-XkYFxT4m55o_G9AQWzNlEL9tMUz95EldwBzAIVwpmOTqonJtL0gr1araIkOKWCed_GJtsFcMclAeuIbgHqvqgCNMjStQf8ZeJjCb0EryZq81fsKx0FWpmYuPjmExKG4iA0r9SyItkJfOYI9A.webp',
    initialDialogue: '음! 그대는 처음 보는 얼굴인데! 내 이름은 렌고쿠 쿄쥬로다! 잘 부탁하지!',
    characterBackground: 'https://image.tmdb.org/t/p/original/s25sv0IoUYWL24MhoYbYU5idlZ5.jpg',
  },
  {
    name: '우즈이 텐겐',
    gender: 'male',
    profileImage: 'https://i.namu.wiki/i/Xl_pAI0yjz_6w9wHsPDy3M1HScvAntS2co5-Mun1JVsh9cFEJEq7g5hnekStr46LADADnWc01Fz4VGhUXzyAJs1FQYZnb25d8I9-3yo93wI0ILyD32ubaThC-Wc0W3zpCTKE-UB2K-mFfAC4Hk3lvw.webp',
    initialDialogue: '오, 새로운 대원인가? 나는 소리의 신, 우즈이 텐겐님이다! 화려하게 잘 지내보자고!',
    characterBackground: 'https://www.ilovepc.co.kr/news/photo/202207/44142_107542_5450.jpg',
  },
  {
    name: '토미오카 기유',
    gender: 'male',
    profileImage: 'https://i.namu.wiki/i/tORvpTrOWSiS6MY-VVFdJXSSohdWmXf7URAdeUv7L99kSBE8v6JXSnDwYzT9S2-NNjKt0AAZRJmtMvQIO7xWwMTEbuLLx14kSQdz2WezNNK95OeYhv6eJzqY7bWRYc9z3xGIMxZBFCip53njr-MgVA.webp',
    initialDialogue: '... ...당신은? ...나는 토미오카 기유. ...용건이라도?',
    characterBackground: 'https://e1.pxfuel.com/desktop-wallpaper/941/811/desktop-wallpaper-tomioka-giyuu-%E2%9D%A3%EF%B8%8F-uploaded-by-white-giyu-tomioka-aesthetic.jpg',
  },
  {
    name: '시나즈가와 사네미',
    gender: 'male',
    profileImage: 'https://i.namu.wiki/i/-SMcBDm3riIwWamO2ZyD_6KyH0Fs6y97z-QndqqQyb7mVEUwcznjBg6mUDUbkuz5ZK0upGTB_yfViTVuCrzxAriuN9v7v_UJ_x2QVh4YyUeOLnpdKmGuWTr_nxB9xJSl1dqbX-pRV05Hk-Fjs0KD5g.webp',
    initialDialogue: '앙? 뭐야, 너. 본부에서 어슬렁거리지 마라. ...쯧, 이름이 뭔데.',
    characterBackground: 'https://i.namu.wiki/i/RRdmtjFb1RuZv_h9martGO2GChXkS9wpQnPQsvUXeLU6rtuKiaLk6BAAzOE6qsVbQ_TrmkfBhAlw8QdKwDWhig.webp',
  },
  {
    name: '토키토 무이치로',
    gender: 'male',
    profileImage: 'https://i.namu.wiki/i/P5NY5EFaJEO9AhHrsWZX5K7ryVHmia19Xd4IidvxFXd9_uLY7HNFU5VV8nlWavEQi8nyDQfi7PvW-H9MtnBulMhBYTFaBhPPJIyBp4PWMRXx0Hssl6bnOhRKzebdVyZrP8Z4q6kXpNTcKPtMvn1lcA.webp',
    initialDialogue: '...저 구름, 무슨 모양이었더라? 어... 안녕. 나한테 볼일 있어?',
    characterBackground: 'https://image.aladin.co.kr/Tobe/Note/76239X/SS2269/638934138908411070_0.jpg?RS=600&FI=100',
  },
  {
    name: '이구로 오바나이',
    gender: 'male',
    profileImage: 'https://i.namu.wiki/i/ic3ZDjeP4WHCyOYjNI9jTjYthT3iZlJupJ9tYfwILHalVw-q19x4Waj8_72JHvkU-dv0nBO3weCOjHXH3Vl1JbB3H0fmwaXRyIMNsk28DoBzsY6E78mNy1r8ojq2qz8qq0NItPhlK9NREi64MRhooQ.webp',
    initialDialogue: '...믿을 수 없는 대원이 늘어나는군. ...내 근처에 함부로 오지 마라.',
    characterBackground: 'https://i.namu.wiki/i/ksQPzQxtXh2QUhJ1XXwa0k5O6sE5xSIEnrZ0GYX5etWs21WuXxobRrJ32Yrigi73C9SXdpHZXntsaX858z67-Q.webp',
  },
  {
    name: '히메지마 교메이',
    gender: 'male',
    profileImage: 'https://i.namu.wiki/i/Y2R_YeAcW0bjjVXBZ4oQqdxeIpYjDWLGj9-KHOVKqC9LlHWw0LrIaCbcxk6oUIEyJySiEbbZZZMSSwdH2yfdaGqRRXxWnnftfUoPqu_DVNxfYrBN1zNzzECaRdCmKVMuA0IQ0gBwxLpIyruCv5QR3g.webp',
    
    initialDialogue: '이런... 가여운 아이로군. ...나무아미타불... 내게 무슨 할 말이 있는가.',
    characterBackground: 'https://i.namu.wiki/i/N27Bx5uNc3Ti0Mx9kcRlw1XUWcAiz564v99P8bxghjbBWTbxg2Rqqot01akhzHW9e7d6k-DfuRuMPDaxaUTqsQ.webp',
  },
];

// 남자를 선택했을 때 공략 가능한 여자 캐릭터
export const FEMALE_CHARACTERS: Character[] = [
  {
    name: '칸로지 미츠리',
    gender: 'female',
    profileImage: 'https://i.namu.wiki/i/PPHjzoPuwFQjoGde30zvK0Z46TGjDXO1yvpzDe3_xmv98gjmeGGuGwGhV86SNQF6GQg4oWUk_mMvgr1a_EpzoyAeMCF_eGbjcuCmJBR_bg1OTY4hoF7NX4vDChjQKSLU2_xYqRvBinvaAP-3plVpjA.webp',
    initialDialogue: '꺄아! 처음 보는 분이네! 멋져라! 내 이름은 칸로지 미츠리야! 잘 부탁해!',
    characterBackground: 'https://i.namu.wiki/i/eHkT3uSrwgS0kGa32-NiGt4rJQM9aXO1WsDHa3hswOlkm4c3hfZ62dGL3p58zjJE1zdF9bDKqEe-0jvwTO4cJQ.webp',
  },
  {
    name: '코쵸우 시노부',
    gender: 'female',
    profileImage: 'https://i.namu.wiki/i/judTEUq38PgoyIjByQ8SIrCWqT5U2lNn7FKtKym4nNwW_itZ-bBINuAlfgAXe0LbG84dfxgkZowDxop1x3rIq-z1KXFCJN7u91nbxRZKRAjukrsEHjMytf65jkgALx1Tt4xaT9iKrOWFQQ9RBmlpgg.webp',
    initialDialogue: '어머, 안녕하세요. 나비 저택에 무슨 일이신가요? 제 이름은 코쵸우 시노부랍니다. 후후.',
    characterBackground: 'https://cdn.eyesmag.com/content/uploads/posts/2025/08/28/879879-49ed3bc7-abf4-4a28-b144-c5b48ac1706b.jpg',
  },
];

export const MALE_DEMON_CHARACTERS: Character[] = [
  {
    name: '키부츠지 무잔',
    gender: 'male',
    profileImage: 'https://i.namu.wiki/i/fmuAuO_RiNoocoyZehldFORSikLFm5IkBXRrDhYuy4XWErLF4dJKkaIrtURpMi8kODtmBUnVKAQ9z4PVZWVH2KL3bkzmqs6ykZbQl2MBVTIK4BEwtxX_a3ghbjMUKsnlN_m8aRxJ-Z124mPCBERFnQ.webp',
    initialDialogue: '...흥미롭군. 네놈, 내 앞에 무릎 꿇을 준비는 되었나?',
    characterBackground: 'https://i.namu.wiki/i/2l3U0JTzomw18r3rFppii8HZWsBsEm279mesv331k4_IRl2QPf6usM14b58Cbt2g5roE1EcaU4dqSy8eIj9d2g.webp',
  },
  {
    name: '코쿠시보',
    gender: 'male',
    profileImage: 'https://i.namu.wiki/i/c9x4B1RTahQsRYnErz0hseBzT7-b4y1HfAn6s1i5Sfk8mSZrmqCsyO9XMXj4SdqM7nT5T5NR_aASHKsUxpyS0j8vELOsQQxyoTBsNS5jnfRkFhD7jL0aeaoGAZXbkaiU3aXfnXoizjywmMvhMJnIdQ.webp',
    initialDialogue: '나의 이름은 코쿠시보... 네놈에게서 범상치 않은 투기가 느껴지는군. ...나와 겨뤄볼 셈인가?',
    characterBackground: 'https://preview.redd.it/kokushibo-im-really-happy-to-finally-see-kokushibo-animated-v0-2u2pjyuj46ha1.jpg?width=640&crop=smart&auto=webp&s=cda5fa28a38579cdbf4dac80d67023ff4c67f4a1',
  },
  {
    name: '아카자',
    gender: 'male',
    profileImage: 'https://i.namu.wiki/i/i7QOdMZitr-_TlPtaSslp10gU0rg1MEusuGR-_xtFluvMSoJEAiC8mAEWvctuLE0LpKb5x7_CxCaPXDnvn-2c-JrxfVE2kiTcaNSUGtq8xfEhuhOQ8esHYPIBiYdUf6WTX0QUdTSPCrI3JKLmR7mLA.webp',
    initialDialogue: '오... 강해 보이는군. 너, 오니가 되지 않겠나? 나와 영원히 싸우자!',
    characterBackground: 'https://data.onnada.com/character/202509/2042573100_d4b328dc__akaza.jpg',
  },
  {
    name: '도우마',
    gender: 'male',
    profileImage: 'https://i.namu.wiki/i/yl3THyBW60GZ3ztDVOao-l3DXV2qqSY1lYEM3rffzq94afFJBa3o_dA4P-_iTAilv_oQG1wWPBt4AI38JDn1YS4SMAN9KJRdwq72KE-A3iVDJzeMncH66VsN7kVbRAeM-ElPH1QZ8gAQ-DJvPt3rCA.webp',
    initialDialogue: '어라? 이런 곳에 어여쁜 아가씨가 어쩐 일일까? 내 이름은 도우마. \'만세극락교\'의 교주란다. 나와 함께 영원한 행복을 찾지 않을래?',
    characterBackground: 'https://mblogthumb-phinf.pstatic.net/MjAyNDEyMTVfMjk4/MDAxNzM0MjYwMjA4Mzk4.QMYdCLbO0ZtALZ_bwB_zVw-M-Jd4xfJ_05CJvoaT5lcg.AAzKdWEbwv-Rkwdxiqo4whDQazaEG_ljdzM-FK91l9Eg.PNG/image.png?type=w800',
  },
  {
    name: '규타로',
    gender: 'male',
    profileImage: 'https://i.namu.wiki/i/vpyU1AhkvLiM7zzb4WjEszceA5Nixn-uMu09IKilm42tBrCASIxQ4grLlquEUrRr2pZKLsm2S6-7AbAVQwZRocyJZ8D6YYDzTLBm2fKzU6iZdvriFVvxKbMwW6G_ExCyX6ocZaRApha383MCwOMjaw.webp',
    initialDialogue: '히히... 뭐야, 너. 제법 맛있는 냄새가 나는데... 내 동생한테 꼬리치려는 거라면... 징수하러 가야겠어. 네놈 목숨으로 말이야.',
    characterBackground: 'https://i.namu.wiki/i/EB_I3smFNVCu7qqgsXIvNLlSLmdGQSUWxVG5coo5qoA6eoUUcxVxLVgfwb3DwuM1-MjC501-LWP7pWAhxaw7aQ.webp',
  },
  {
    name: '굣코',
    gender: 'male',
    profileImage: 'https://i.namu.wiki/i/uqSPEI3Llyc0r2fNHGzAkdWE1K_QxtnXWOwfzCWzU6ISB_9dZ6VIptCsJ56kpSyA1AaBP980gxUNT5HUWzNA6vzKJNDSovHfTxY8OYeRlumDgyw2tQptbkS2TLD-zyAxsTVQfVU0E9woBuLPaZ8Z-g.webp',
    sprite: 'https://i.pinimg.com/originals/8a/85/51/8a855139268f804706fd702f37c1569a.png',
    initialDialogue: '효효효... 이 얼마나 아름다운 비극인가! 나의 예술 작품이 될 자격이 있는 육체로군. 내 이름은 굣코. 영광으로 알도록.',
    characterBackground: 'https://i.namu.wiki/i/QoCIF32_R3nBO3GUSNDXt-XXAoJfhdXomGxFrRYMLQBG0RLfh4KHZnDmnz8UEmEQv3jbKjEfnjbt2FZkVKT4Ag.webp',
  },
  {
    name: '한텐구',
    gender: 'male',
    profileImage: 'https://i.namu.wiki/i/9wXjBAr5xkqYcNGttBFdmFameFlGyNjFg3pFCu3Fei8cO0aMeBc54Irb9Pmj9ikSKpz7Sf9QWYyH-Fh-gQ_uMw7-vZ03fLzn721ANtTTOKk021myoKWJdxfJ5MhrJYDijnygYseGYHnbSopSRuT3ng.webp',
    sprite: 'https://www.seekpng.com/png/full/854-8547444_hantengu-demon-slayer.png',
    initialDialogue: '히이이익! 나, 나를 괴롭히지 말아다오! 제발... 나는 그저 약하고 불쌍한 늙은이일 뿐이니...',
    characterBackground: 'https://i.namu.wiki/i/pvXXECwSJmbLm9C2wI8eyzcAZeDRL95a3yTPbGZY8rgwUh3ZzNKjuUD2wmY6e7H02wCrJsxUTWh6SYW-1rdgiA.webp',
  },
];

export const FEMALE_DEMON_CHARACTERS: Character[] = [
    {
        name: '다키',
        gender: 'female',
        profileImage: 'https://i.namu.wiki/i/MuwqAtTIsf5WRJYz5JJbU_GjPLVkewzvrYKZM5SjkFvynkokgezrHAUyoGztOen0FmWpY9UDmTMMga_yyH57QlHg3T3sdD5dS9fGJv86WlueSRuM3QeW2eDzu_i7jn2T5JCDXGaiY1yJKeUAIzoXCw.webp',  
        initialDialogue: '어머, 못생긴 게 여긴 어쩐 일이야? 여긴 아름다운 나한테 어울리는 곳이라고. ...뭐? 네가 내 상대? 웃기지 마!',
        characterBackground: 'https://i.namu.wiki/i/w3yjhLNg2771KxV3EGQO9jsN3WdTaN2rCO2CMy8LL_yqGrR17oAQQNG7_tajkuy5bwjLucNbj_0SRa4wYchiYw.webp',
    },
    {
        name: '나키메',
        gender: 'female',
        profileImage: 'https://i.namu.wiki/i/hHfxkYjsL5iUEEQog8H1H6jHGszGimD9o1Ovexr5cO8GMU_tW5w-RWHenJWPqO4N77w9j0svssKG3fzm6oVKUV_bi6sVhuLynKQ3AUwOW3FUBpfK8HJ8mGRny-AuYrARAFPpTwHCUoyJUb4FUNKQ7A.webp',
        initialDialogue: '... ... ... (비파 소리가 울려 퍼진다.) ...무잔 님의 부름이 아니다. ...넌, 누구지?',
        characterBackground: 'https://data.onnada.com/character/202509/2042573100_7a787f41_nakime.jpg',
    },
];


export const getInitialScene = (character: Character, playerName: string): Scene => ({
  character: character.name,
  // Fix: Add missing 'role' property to satisfy the Scene type. The initial scene is always from the model.
  role: 'model',
  text: character.initialDialogue,
  background: ['키부츠지 무잔', '코쿠시보', '아카자', '도우마', '규타로', '다키', '나키메', '굣코', '한텐구'].includes(character.name) ? 'INFINITY_CASTLE' : 'HQ_DAY',
  choices: [],
  affinityChange: 0,
});