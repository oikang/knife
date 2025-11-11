import React, { useState } from 'react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGuestLogin: () => void;
  onLoginSuccess: (nickname: string) => void;
}

const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const NaverIcon = () => (
    <svg className="h-6 w-6 mr-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.25 6H9.75V11.25L14.25 6Z" fill="#FFF"/>
        <path d="M9.75 18H14.25V12.75L9.75 18Z" fill="#FFF"/>
    </svg>
);

const KakaoIcon = () => (
    <svg className="h-6 w-6 mr-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 3C16.97 3 21 6.582 21 10.714C21 13.14 19.782 15.31 17.85 16.73L17.83 16.745L17.994 18.23C18.102 19.24 17.387 20.122 16.368 20.122C16.03 20.122 15.702 20.033 15.422 19.868L12.79 18.114C12.525 18.094 12.263 18.082 12 18.082C7.03 18.082 3 14.846 3 10.714C3 6.582 7.03 3 12 3Z" fill="#3C1E1E"/>
    </svg>
);

const GuestIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

type View = 'initial' | 'email' | 'naver' | 'kakao' | 'nickname_setup' | 'privacy_consent';
type Provider = '이메일' | '네이버' | '카카오톡' | '';

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onGuestLogin, onLoginSuccess }) => {
  const [view, setView] = useState<View>('initial');
  const [provider, setProvider] = useState<Provider>('');
  const [nickname, setNickname] = useState('');

  if (!isOpen) {
    return null;
  }

  const handleSocialLoginClick = (selectedProvider: '이메일' | '네이버' | '카카오톡') => {
    setProvider(selectedProvider);
    setView('privacy_consent');
  };

  const handlePrivacyAgree = () => {
    switch (provider) {
        case '이메일': setView('email'); break;
        case '네이버': setView('naver'); break;
        case '카카오톡': setView('kakao'); break;
        default: setView('initial');
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setView('nickname_setup');
  };

  const handleNicknameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(nickname.trim()){
        onLoginSuccess(nickname);
    } else {
        alert('닉네임을 입력해주세요.');
    }
  };

  const handleClose = () => {
    setView('initial');
    setProvider('');
    setNickname('');
    onClose();
  };

  const getTitle = () => {
    switch(view) {
      case 'initial': return '로그인';
      case 'privacy_consent': return '개인정보처리방침';
      case 'email': return '이메일로 계속하기';
      case 'naver': return '네이버 로그인';
      case 'kakao': return '카카오 로그인';
      case 'nickname_setup': return '닉네임 설정';
      default: return '로그인';
    }
  }

  const renderInitialView = () => (
    <div className="flex flex-col gap-4">
        <button onClick={() => handleSocialLoginClick('이메일')} className="w-full flex items-center justify-center bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-4 rounded-lg transition-colors">
            <MailIcon />
            <span>이메일로 시작하기</span>
        </button>
        <button onClick={() => handleSocialLoginClick('네이버')} className="w-full flex items-center justify-center bg-[#03C75A] hover:bg-opacity-90 text-white font-bold py-3 px-4 rounded-lg transition-colors">
            <NaverIcon />
            <span>네이버로 시작하기</span>
        </button>
        <button onClick={() => handleSocialLoginClick('카카오톡')} className="w-full flex items-center justify-center bg-[#FEE500] hover:bg-opacity-90 text-black font-bold py-3 px-4 rounded-lg transition-colors">
            <KakaoIcon />
            <span>카카오톡으로 시작하기</span>
        </button>
        <button onClick={onGuestLogin} className="w-full flex items-center justify-center bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-colors">
            <GuestIcon />
            <span>게스트로 시작하기</span>
        </button>
    </div>
  );

  const renderPrivacyConsentView = () => (
    <div>
        <h3 className="text-xl font-bold mb-2">개인정보 수집 및 이용 동의</h3>
        <div className="text-sm text-gray-300 bg-gray-700 p-3 rounded-md h-40 overflow-y-auto mb-4 custom-scrollbar">
            <p className="font-bold">1. 수집하는 개인정보 항목</p>
            <p className="pl-2">- 닉네임</p>
            <br/>
            <p className="font-bold">2. 개인정보의 수집 및 이용 목적</p>
            <p className="pl-2">- 게임 진행 및 저장 데이터 식별</p>
            <br/>
            <p className="font-bold">3. 개인정보의 보유 및 이용기간</p>
            <p className="pl-2">- 앱 삭제 또는 사용자의 데이터 삭제 요청 시까지 보유 및 이용됩니다.</p>
            <br/>
            <p>귀하는 개인정보 수집 및 이용에 대한 동의를 거부할 권리가 있습니다. 다만, 동의를 거부할 경우 서비스 이용이 제한될 수 있습니다.</p>
        </div>
        <div className="flex flex-col gap-2">
            <button onClick={handlePrivacyAgree} className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg">
                동의하고 계속하기
            </button>
            <button type="button" onClick={() => setView('initial')} className="w-full bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg">
                뒤로
            </button>
        </div>
        <style>{`
          .custom-scrollbar::-webkit-scrollbar {
              width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
              background: transparent; 
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
              background: #4a5568;
              border-radius: 3px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
              background: #718096;
          }
        `}</style>
    </div>
  );

  const renderLoginView = (brandColor: string, backView: View) => (
      <form onSubmit={handleLoginSubmit}>
        <p className="mb-4 text-gray-300">계속하려면 계정 정보를 입력하세요.</p>
        <input 
          type="email"
          placeholder="아이디 또는 이메일"
          required
          className="w-full p-3 bg-gray-700 text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
          aria-label="아이디 또는 이메일 입력"
        />
         <input 
          type="password"
          placeholder="비밀번호"
          required
          className="w-full p-3 bg-gray-700 text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
          aria-label="비밀번호 입력"
        />
        <div className="flex flex-col gap-2">
            <button type="submit" className={`w-full text-white font-bold py-3 px-4 rounded-lg transition-colors`} style={{backgroundColor: brandColor}}>
                로그인
            </button>
            <button type="button" onClick={() => setView('initial')} className="w-full bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                뒤로
            </button>
        </div>
      </form>
  );

  const renderNicknameSetupView = () => (
     <form onSubmit={handleNicknameSubmit}>
        <p className="mb-4 text-gray-300">게임에서 사용할 닉네임을 입력하세요.</p>
        <input 
          type="text"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="닉네임 (15자 이내)"
          maxLength={15}
          required
          className="w-full p-3 bg-gray-700 text-white rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
          aria-label="닉네임 입력"
        />
        <div className="flex flex-col gap-2">
            <button type="submit" className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition-colors">
                확인
            </button>
            <button type="button" onClick={() => setView('initial')} className="w-full bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                뒤로
            </button>
        </div>
      </form>
  );

  const renderContent = () => {
    switch (view) {
        case 'initial': return renderInitialView();
        case 'privacy_consent': return renderPrivacyConsentView();
        case 'email': return renderLoginView('#5a67d8', 'initial'); // indigo-500
        case 'naver': return renderLoginView('#03C75A', 'initial');
        case 'kakao': return renderLoginView('#FEE500', 'initial');
        case 'nickname_setup': return renderNicknameSetupView();
        default: return renderInitialView();
    }
  }


  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 animate-fade-in"
      onClick={handleClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="bg-gray-800 rounded-lg shadow-2xl p-8 w-full max-w-sm text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">{getTitle()}</h2>
          <button onClick={handleClose} className="text-gray-400 hover:text-white text-2xl" aria-label="닫기">&times;</button>
        </div>
        
        {renderContent()}

      </div>
       <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default LoginModal;