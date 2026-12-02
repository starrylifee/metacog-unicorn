import Link from 'next/link';

export const metadata = { title: '이용약관 | 메타인지 유니콘' };
export const dynamic = 'force-dynamic';

export default function TermsPage() {
  const effective = Date.now() >= Date.parse('2026-12-11T00:00:00+09:00');

  return (
    <div className="page-container">
      <div className="content-wrapper content-medium">
        <div className="legal-card">
          <div className="legal-header">
            <Link href="/" className="btn btn-ghost btn-sm">처음으로</Link>
            <h1 className="heading-section">메타인지 유니콘 이용약관</h1>
          </div>
          <div className="legal-body">
            <section className="legal-section" id="revision-notice" aria-labelledby="notice-heading">
              <h2 id="notice-heading">이용약관 개정 안내</h2>
              <p>공지일은 <time dateTime="2026-12-03">2026년 12월 3일</time>이며, 개정 약관은
                {' '}<strong><time dateTime="2026-12-11T00:00:00+09:00">2026년 12월 11일 0시(한국시간)</time></strong>부터 적용됩니다.</p>
              <p>앱뜰이 운영하는 교육용 앱의 공통 이용 조건을 한곳에서 확인할 수 있도록 약관을 개정합니다.
                메타인지 유니콘에서 과제에 참여하고 학습 기록과 포인트를 관리하는 방법은 아래 보충 조항에 담았습니다.</p>
              <p>{effective ? '현재는 앱뜰 공통 이용약관과 아래 앱별 보충 조항이 적용됩니다.' : '2026년 12월 10일까지는 기존 이용약관이 적용됩니다. 아래에서 기존 원문과 개정 내용을 함께 확인할 수 있습니다.'}</p>
              <Link href="/terms/2026-03-20" style={{ textDecoration: 'underline' }}>
                기존 이용약관 전문 (2026년 3월 20일 시행 · 12월 10일까지 적용)
              </Link>
            </section>
            <section className="legal-section" aria-labelledby="common-heading">
              <h2 id="common-heading">앱뜰 공통 이용약관</h2>
              <p>2026년 12월 11일부터 메타인지 유니콘에는 앱뜰 공통 이용약관이 기본으로 적용됩니다.
                서비스 이용, 이용자의 의무, 저작권과 분쟁 해결 등 공통 조건은 다음 원문에서 확인할 수 있습니다.</p>
              <a href="https://apptteul.vercel.app/terms" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>앱뜰 공통 이용약관 전문 보기</a>
            </section>
            <section className="legal-section" aria-labelledby="supplement-heading">
              <h2 id="supplement-heading">메타인지 유니콘 보충 조항</h2>
              <p><strong>과제 참여.</strong> 교사는 Google 계정으로 로그인해 과제를 만들고 관리하며 학생의 결과를 확인합니다.
                {' '}학생은 별도 회원가입 없이 교사가 알려 준 과제 입장 코드와 자신의 출석번호를 입력해 AI 대화에 참여합니다. 만 14세 미만 학생은 학교 수업 운영 절차에 따라 보호자(법정대리인)의 동의를 받은 후 이용할 수 있습니다.</p>
              <p><strong>AI 피드백과 평가.</strong> 학생은 AI와 대화하며 학습 내용을 설명하고 피드백을 받습니다. AI의 질문, 점수와 피드백은 학습을 돕는 참고 자료입니다. 최종적인 교육적 판단과 활용 책임은 교사에게 있습니다.</p>
              <p><strong>그라운드(Grownd) 포인트.</strong> 교사가 외부 연동을 설정하면 승인된 학습 결과를 바탕으로 포인트를 지급할 수 있습니다. 연동된 외부 서비스의 내용과 처리 결과는 해당 서비스 제공자가 책임집니다.</p>
              <p><strong>이용 중단과 기록 삭제.</strong> 교사는 언제든 이용을 중단하고 운영자에게 저장된 설정이나 기록의 삭제를 요청할 수 있습니다. 학생의 제출 기록은 교사의 관리 기능 또는 별도 요청을 통해 삭제할 수 있습니다.</p>
              <p><strong>과제와 대화의 이용 원칙.</strong> 허위 내용을 입력·등록하거나 타인의 정보를 무단 사용해서는 안 됩니다. 공서양속에 반하는 내용을 입력·게시하는 행위에도 공통약관의 이용자 의무가 적용됩니다.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
