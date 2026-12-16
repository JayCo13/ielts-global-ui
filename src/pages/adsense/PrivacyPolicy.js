import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import PolicyLayout, { Section, Bullets, EmailLink, WhatsAppLink } from '../../components/PolicyLayout';
import { BUSINESS } from '../../components/BusinessInfo';

// Personal Data Protection Policy — rewritten 2026-12-11 (2.4 promotional email opt-in added 2026-12-16) for Vietnam's Law on Personal Data
// Protection No. 91/2025/QH15 and Decree 356/2025/ND-CP. English is shown by default; the
// Vietnamese text (?lang=vi) is the version filed with the authorities. Keep both in step:
// when the policy changes, update UPDATED_* here and POLICY_VERSION in utils/consent.js.
const UPDATED_EN = '16 December 2026';
const UPDATED_VI = '16/12/2026';

const Sub = ({ title, children }) => (
  <div className="space-y-2">
    <h3 className="font-semibold text-gray-900">{title}</h3>
    {children}
  </div>
);

const Table = ({ head, rows }) => (
  <div className="overflow-x-auto -mx-1">
    <table className="min-w-full text-sm border border-gray-200 rounded-lg">
      <thead className="bg-gray-50">
        <tr>{head.map((h) => <th key={h} className="text-left font-semibold text-gray-900 px-3 py-2 border-b border-gray-200 align-top">{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className="border-b border-gray-100 last:border-b-0">
            {r.map((c, j) => <td key={j} className="px-3 py-2 align-top text-gray-700">{c}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/* ──────────────────────────────── English ──────────────────────────────── */

const RECIPIENTS_EN = [
  ['Koyeb SAS (France)', 'Application servers (Frankfurt, Germany)', 'Processor — runs the website backend; data passes through it while requests are handled'],
  ['PingCAP — TiDB Cloud (Singapore region, on Amazon Web Services)', 'Database hosting', 'Processor — stores account data, test history, essays, scores and transaction records'],
  ['Cloudflare, Inc. (USA)', 'R2 file storage; DNS, network security and bot protection', 'Processor — stores Speaking recordings (private, random keys) and images you upload; sees IP addresses for security'],
  ['Google LLC (USA)', 'Gemini API (AI scoring of Writing and Speaking), Google Sign-In', 'Processor — receives essay text, Speaking audio and the task prompt; receives your Google login if you choose it'],
  ['Groq, Inc. (USA)', 'Speech-to-text and translation API', 'Processor — receives Speaking audio to produce a transcript, and text you ask to translate'],
  ['Netlify, Inc. (USA)', 'Hosting of the website front end', 'Processor — technical data (IP address, browser) in server logs'],
  ['Email delivery provider (e.g. Resend, Inc., USA)', 'Sending service emails', 'Processor — receives your email address and the content of service emails'],
  ['Lemon Squeezy LLC (USA); 9Pay JSC and PayOS (Vietnam)', 'Payment processing', 'Payment provider — collects card or bank details directly; we receive only order and payment status'],
];

const PolicyEN = () => (
  <>
    <p className="text-sm text-gray-500 mb-6">Last updated: {UPDATED_EN}</p>
    <p className="text-gray-700 mb-4">
      <strong>ieltscomputertest.com</strong> (“we”, “us”) respects your privacy and protects your personal data in accordance with
      Vietnam’s Law on Personal Data Protection No. 91/2025/QH15, Decree No. 356/2025/ND-CP and other applicable laws of Vietnam.
    </p>
    <p className="text-gray-700 mb-7">
      This policy explains how we collect, use, store, process, transfer and delete your personal data when you visit and use the website.
    </p>

    <Section title="1. Personal data we collect">
      <p>We only collect the data needed to run and provide our online IELTS practice service:</p>
      <Sub title="1.1. Account and contact information">
        <Bullets items={[
          'A display name (username) that you choose — you do not have to use your real name.',
          'The email address used to register.',
          'If you sign in with Google: your Google account email, name and profile picture, shared by Google with your permission.',
        ]} />
      </Sub>
      <Sub title="1.2. Learning data and content you create">
        <Bullets items={[
          'History of mock tests and practice sessions.',
          'Essays you write in the Writing section, and images you upload for custom Writing tasks.',
          'Voice recordings of your answers in the Speaking section, and their transcripts.',
          'Scores, feedback and history of your use of the learning features.',
        ]} />
      </Sub>
      <Sub title="1.3. Transaction information">
        <Bullets items={[
          'History of the packages you buy and use.',
          'Order ID, amount and payment status.',
          'Information needed to verify and reconcile transactions.',
        ]} />
        <p>
          Card details and bank login details are handled directly by the payment provider. We do not collect or store them.
        </p>
      </Sub>
      <Sub title="1.4. Technical data">
        <Bullets items={[
          'IP address.',
          'Device type, operating system and browser, and a device identifier derived from them (used to protect accounts from being shared).',
          'Cookies and browser local storage.',
          'History of interaction with website features and technical information used to keep the system secure.',
        ]} />
      </Sub>
      <Sub title="1.5. Affiliate and Creator programs (only if you join)">
        <Bullets items={[
          'Full name, phone number and the bank details you give us for payouts.',
          'Links to your social media channels and videos, and the view statistics or proof you submit.',
        ]} />
      </Sub>
      <p>
        We do not ask for your national ID number or biometric data for identification. However, essays and recordings you submit may
        contain personal or sensitive information. Please avoid including unnecessary personal information in your essays or recordings.
      </p>
    </Section>

    <Section title="2. Purposes of processing and our email rules">
      <p>
        Personal data is processed only as far as needed to provide the service, perform our agreement with you, meet legal obligations,
        or on the basis of your valid consent as provided by law.
      </p>
      <Sub title="2.1. Running your account and scoring">
        <Bullets items={[
          'Creating and managing your account.',
          'Authenticating sign-in and managing access to practice packages.',
          'Storing your learning history and results.',
          'Providing practice features, automatic scoring and feedback by artificial intelligence (AI).',
        ]} />
      </Sub>
      <Sub title="2.2. Use of AI for scoring">
        <p>
          Your Writing essays and Speaking recordings may be sent to Google’s Gemini API to produce automatic scores and feedback.
          Speaking recordings may also be sent to Groq’s speech-to-text API to create a transcript during the test.
        </p>
        <p>
          We only send the content needed for scoring together with the test question. We do not attach your email address, password
          or payment information to AI requests. Please do not put sensitive personal information into content you submit for scoring.
        </p>
      </Sub>
      <Sub title="2.3. Service emails and system notices">
        <p>We use your email address only for messages directly related to your account and the service:</p>
        <Bullets items={[
          'Confirming that your account has been created.',
          'Password recovery and email address verification.',
          'Order confirmation and payment status.',
          'Important changes to this policy and to the Terms of Use.',
          'Security alerts and other necessary account notices.',
        ]} />
      </Sub>
      <Sub title="2.4. Promotional and marketing emails">
        <Bullets items={[
          'We use your email address to send news about our products and services, special offers or other marketing content only if you have actively agreed to receive it (a separate, optional box at sign-up or in your profile, never pre-ticked). Your account works the same whether or not you tick it.',
          'You can refuse promotional emails or withdraw your consent at any time: untick the box in your profile, or click the unsubscribe link at the bottom of any promotional email. Once we receive your choice, we stop sending you promotional and marketing emails.',
          'We do not give your email address to third parties for their advertising or commercial marketing without your consent.',
        ]} />
      </Sub>
      <Sub title="2.5. Security and legal compliance">
        <Bullets items={[
          'Detecting and preventing fraud, unauthorized access and account abuse.',
          'Keeping the system stable and secure.',
          'Meeting accounting, tax and other legal obligations.',
        ]} />
      </Sub>
    </Section>

    <Section title="3. How long we keep data">
      <p>We keep data only for as long as needed for the purposes in this policy, or for as long as the law requires.</p>
      <Sub title="3.1. Account and learning data">
        <p>
          Account data, test history, Writing essays, Speaking recordings and scores are kept while your account is active or until you
          ask us to delete them, unless the law requires otherwise.
        </p>
      </Sub>
      <Sub title="3.2. Transaction data">
        <p>
          Order and transaction records and accounting documents are kept for the periods required by accounting, tax and related laws —
          for accounting documents used directly for bookkeeping and financial statements, at least 10 years where the law requires it.
        </p>
      </Sub>
      <Sub title="3.3. Technical data">
        <p>Cookies, session data and technical information are kept for as long as needed for security, operation and your settings.</p>
      </Sub>
      <p>When data is no longer needed and there is no legal duty to keep it, we delete it or de-identify it.</p>
    </Section>

    <Section title="4. Who can access your data, and transfers abroad">
      <p>We do not sell, rent or trade your personal data. Data is only accessed or processed by parties directly involved in providing the service:</p>
      <Sub title="4.1. Our staff">
        <p>Technical, operations and customer-support staff of {BUSINESS.nameEn}, within their assigned duties.</p>
      </Sub>
      <Sub title="4.2. Service providers, including outside Vietnam">
        <p>
          To run the website we use the technology and payment providers below. Some of them store or process data on servers outside
          Vietnam, so using them involves transferring personal data abroad. They act on our instructions, within the scope of the
          service, under their data-processing terms, and data is sent to them over encrypted (HTTPS/TLS) connections. We carry out the
          impact assessment and filing obligations for cross-border transfers required by Vietnamese law.
        </p>
        <Table head={['Provider', 'Service', 'Role and data']} rows={RECIPIENTS_EN} />
      </Sub>
      <Sub title="4.3. Competent state authorities">
        <p>Data may be provided to competent Vietnamese authorities when they lawfully request it.</p>
      </Sub>
    </Section>

    <Section title="5. Your rights and how to delete your data">
      <p>Under the law on personal data protection, you have the following rights:</p>
      <Sub title="5.1. Right to be informed and to access">
        <p>You have the right to be told how your personal data is collected, processed, stored and used, and to see it.</p>
      </Sub>
      <Sub title="5.2. Right to correct">
        <p>You can update your account information yourself in your profile, or ask us to correct inaccurate data.</p>
      </Sub>
      <Sub title="5.3. Right to withdraw consent">
        <p>
          You can withdraw a consent you gave earlier. This does not affect processing done before the withdrawal. If you withdraw consent
          for, or ask us to stop, processing that is needed to run your account, some features may stop working.
        </p>
      </Sub>
      <Sub title="5.4. Right to restrict and to object">
        <p>You can ask us to restrict, or object to, the processing of your personal data in the cases provided by law.</p>
      </Sub>
      <Sub title="5.5. Right to obtain your data">
        <p>You can ask for a copy of your personal data as provided by law.</p>
      </Sub>
      <Sub title="5.6. Right to have your data deleted">
        <p>You can ask us to delete your account and personal data by contacting:</p>
        <Bullets items={[
          <><strong>Email:</strong> <EmailLink /></>,
          <><strong>WhatsApp:</strong> <WhatsAppLink /></>,
        ]} />
        <p>How it works:</p>
        <Bullets items={[
          'Send your request with the information needed to show the account is yours.',
          'We receive and verify the request, so that no one can delete your data without permission.',
          'Once verified, we delete your account data, test history, Writing essays, Speaking recordings and other related data that can be deleted.',
          'We aim to finish deleting the data from our live systems within 72 hours of successful verification, unless there is a technical obstacle or a legal duty to keep it.',
          'We tell you the result by email.',
        ]} />
        <p>
          Data held in backups or in our providers’ systems is deleted according to technical feasibility, the providers’ procedures and
          legal obligations. Until it can be fully deleted, it stays protected and its processing is restricted.
        </p>
      </Sub>
      <Sub title="5.7. When data cannot be deleted immediately">
        <p>A deletion request may not be carried out for data that the law requires us to keep, or that may not be deleted. For example:</p>
        <Bullets items={[
          'Accounting documents, invoices and records needed for tax obligations.',
          'Data that must be kept at the lawful request of a competent authority.',
          'Other exceptions provided by law.',
        ]} />
        <p>In these cases we tell you why, and keep and process the data only as far as necessary and permitted by law.</p>
      </Sub>
      <Sub title="5.8. Time limits for handling requests">
        <p>
          We receive, answer and carry out your requests within the time limits set by Decree 356/2025/ND-CP and other applicable law.
          The 72-hour target in section 5.6 is our service goal; it does not replace or reduce your legal rights or our legal obligations.
        </p>
      </Sub>
      <Sub title="5.9. Children’s personal data">
        <p>
          The service is intended for users aged 16 and over. Users under 16 may only use it with the consent of a parent or legal guardian,
          who gives consent and exercises the related rights as provided by law. Where the law requires the consent of both the child and
          the parent or guardian, we follow that requirement. If you believe a child has given us data without valid consent, please contact us
          and we will delete it.
        </p>
      </Sub>
    </Section>

    <Section title="6. Cookies and browser storage">
      <p>The website uses cookies and browser local storage for necessary functions such as:</p>
      <Bullets items={[
        'Keeping you signed in.',
        'Remembering your account status and settings.',
        'Temporarily saving the test you are working on.',
        'Supporting security and detecting unusual access.',
      ]} />
      <p>We do not use third-party advertising or tracking cookies.</p>
      <p>You can manage or delete cookies in your browser settings. Turning off essential cookies or clearing local storage may sign you out, reset your settings, or lose work that has not yet been submitted.</p>
    </Section>

    <Section title="7. How we protect data and handle incidents">
      <p>We apply appropriate technical and organizational measures to protect personal data, including:</p>
      <Bullets items={[
        'HTTPS/TLS encryption for data in transit.',
        'Access to data limited by role and duty.',
        'Hashed passwords and measures against unauthorized access to accounts.',
        'Speaking recordings stored privately, playable only by their owner through our server.',
        'Data backups and appropriate system recovery measures.',
      ]} />
      <p>If we detect a personal data breach, we take the necessary steps to stop it, limit the harm and fix it.</p>
      <p>
        We notify the competent authority within the time limits and in the cases provided by law, including within 72 hours where that
        deadline applies. Affected users are notified when the law requires it or when needed to protect their rights and interests.
      </p>
    </Section>

    <Section title="8. Data controller and complaints">
      <Bullets items={[
        <><strong>Data controller:</strong> {BUSINESS.nameEn} ({BUSINESS.nameVi})</>,
        <><strong>Business owner:</strong> {BUSINESS.ownerEn}</>,
        <><strong>Tax ID / Business registration No.:</strong> {BUSINESS.taxId}</>,
        <><strong>Address:</strong> {BUSINESS.addressEn}</>,
        <><strong>Email for requests and complaints:</strong> <EmailLink /></>,
        <><strong>WhatsApp:</strong> <WhatsAppLink /></>,
      ]} />
      <p>
        Every report about data protection is received, checked and answered with a proposed resolution within 7 working days from the
        day we receive complete information. Requests to exercise your rights as a data subject are handled within the time limits set by law.
      </p>
    </Section>

    <Section title="9. Changes to this policy">
      <p>
        We may update this policy when our operations, features, data-processing technology or the law change. Important changes are
        announced on the website or by other suitable means, and each new version is published with its update date.
      </p>
    </Section>

    <Section title="10. Disclaimer">
      <p>This website is not affiliated with, endorsed by, or officially connected to any educational organization.</p>
    </Section>

    <p className="text-gray-700 mt-8">
      We value your privacy and are committed to using personal data responsibly, transparently and only for providing our service.
    </p>
  </>
);

/* ──────────────────────────────── Tiếng Việt ──────────────────────────────── */

const RECIPIENTS_VI = [
  ['Koyeb SAS (Pháp)', 'Máy chủ ứng dụng (Frankfurt, Đức)', 'Bên xử lý — vận hành phần máy chủ của website; dữ liệu đi qua khi xử lý yêu cầu'],
  ['PingCAP — TiDB Cloud (khu vực Singapore, trên hạ tầng Amazon Web Services)', 'Lưu trữ cơ sở dữ liệu', 'Bên xử lý — lưu dữ liệu tài khoản, lịch sử làm bài, bài viết, điểm và giao dịch'],
  ['Cloudflare, Inc. (Hoa Kỳ)', 'Lưu trữ tệp R2; DNS, bảo mật mạng và chống bot', 'Bên xử lý — lưu bản ghi âm Speaking (riêng tư, khóa ngẫu nhiên) và ảnh người dùng tải lên; thấy địa chỉ IP phục vụ bảo mật'],
  ['Google LLC (Hoa Kỳ)', 'Gemini API (AI chấm Writing, Speaking), Đăng nhập bằng Google', 'Bên xử lý — nhận nội dung bài viết, âm thanh Speaking và đề bài; nhận thông tin đăng nhập Google nếu người dùng chọn'],
  ['Groq, Inc. (Hoa Kỳ)', 'API chuyển giọng nói thành văn bản và dịch', 'Bên xử lý — nhận âm thanh Speaking để tạo bản chép lời, và đoạn văn bản người dùng yêu cầu dịch'],
  ['Netlify, Inc. (Hoa Kỳ)', 'Lưu trữ giao diện website', 'Bên xử lý — dữ liệu kỹ thuật (địa chỉ IP, trình duyệt) trong nhật ký máy chủ'],
  ['Nhà cung cấp dịch vụ gửi email (ví dụ Resend, Inc., Hoa Kỳ)', 'Gửi email dịch vụ', 'Bên xử lý — nhận địa chỉ email và nội dung email dịch vụ'],
  ['Lemon Squeezy LLC (Hoa Kỳ); Công ty CP 9Pay và PayOS (Việt Nam)', 'Xử lý thanh toán', 'Đơn vị thanh toán — trực tiếp thu thập thông tin thẻ/ngân hàng; chúng tôi chỉ nhận mã đơn và trạng thái thanh toán'],
];

const PolicyVI = () => (
  <>
    <p className="text-sm text-gray-500 mb-6">Cập nhật lần cuối: {UPDATED_VI}</p>
    <p className="text-gray-700 mb-4">
      Hệ thống luyện thi trực tuyến <strong>ieltscomputertest.com</strong> cam kết tôn trọng quyền riêng tư và bảo vệ dữ liệu cá nhân của
      người dùng theo quy định của Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15, Nghị định 356/2025/NĐ-CP và các quy định pháp luật Việt Nam có liên quan.
    </p>
    <p className="text-gray-700 mb-7">
      Chính sách này giải thích cách chúng tôi thu thập, sử dụng, lưu trữ, xử lý, chuyển giao và xóa dữ liệu cá nhân của người dùng trong
      quá trình truy cập và sử dụng website.
    </p>

    <Section title="1. Các loại dữ liệu cá nhân được thu thập">
      <p>Chúng tôi chỉ thu thập những dữ liệu cần thiết để vận hành và cung cấp dịch vụ luyện thi trực tuyến, bao gồm:</p>
      <Sub title="1.1. Thông tin tài khoản và liên hệ">
        <Bullets items={[
          'Tên hiển thị do người dùng tự đặt, không bắt buộc phải sử dụng họ tên thật.',
          'Địa chỉ email đăng ký tài khoản.',
          'Nếu đăng nhập bằng Google: địa chỉ email, tên và ảnh đại diện tài khoản Google do Google chia sẻ khi người dùng cho phép.',
        ]} />
      </Sub>
      <Sub title="1.2. Dữ liệu học tập và nội dung do người dùng tạo ra">
        <Bullets items={[
          'Lịch sử làm bài thi thử và luyện tập.',
          'Bài viết trong phần thi Writing và hình ảnh người dùng tải lên cho đề Writing tự tạo.',
          'Bản ghi âm giọng nói trong phần thi Speaking và bản chép lời tương ứng.',
          'Kết quả chấm điểm, nhận xét và lịch sử sử dụng các tính năng học tập.',
        ]} />
      </Sub>
      <Sub title="1.3. Thông tin giao dịch">
        <Bullets items={[
          'Lịch sử đăng ký và sử dụng các gói dịch vụ.',
          'Mã đơn hàng, giá trị giao dịch và trạng thái thanh toán.',
          'Thông tin cần thiết để xác minh và đối soát giao dịch.',
        ]} />
        <p>
          Thông tin thẻ ngân hàng và thông tin đăng nhập tài khoản ngân hàng được xử lý trực tiếp bởi đơn vị cung cấp dịch vụ thanh toán.
          Chúng tôi không chủ động thu thập hoặc lưu trữ các thông tin này.
        </p>
      </Sub>
      <Sub title="1.4. Dữ liệu kỹ thuật">
        <Bullets items={[
          'Địa chỉ IP.',
          'Loại thiết bị, hệ điều hành, trình duyệt và mã thiết bị được tạo từ các thông tin này (dùng để chống chia sẻ tài khoản).',
          'Cookie và dữ liệu lưu trữ cục bộ (Local Storage).',
          'Lịch sử tương tác với các tính năng trên website và thông tin kỹ thuật phục vụ bảo mật hệ thống.',
        ]} />
      </Sub>
      <Sub title="1.5. Chương trình Cộng tác viên (Affiliate) và Nhà sáng tạo (Creator) — chỉ khi người dùng tham gia">
        <Bullets items={[
          'Họ tên, số điện thoại và thông tin tài khoản ngân hàng do người dùng cung cấp để nhận thanh toán.',
          'Đường dẫn kênh mạng xã hội, video và số liệu lượt xem hoặc bằng chứng do người dùng gửi.',
        ]} />
      </Sub>
      <p>
        Chúng tôi không chủ động yêu cầu người dùng cung cấp số Căn cước công dân hoặc dữ liệu sinh trắc học nhằm mục đích định danh.
        Tuy nhiên, nội dung bài làm và bản ghi âm do người dùng cung cấp có thể chứa dữ liệu cá nhân hoặc thông tin nhạy cảm. Người dùng
        nên tránh đưa thông tin cá nhân không cần thiết vào bài viết hoặc bản ghi âm.
      </p>
    </Section>

    <Section title="2. Mục đích xử lý dữ liệu và nguyên tắc gửi email">
      <p>
        Dữ liệu cá nhân được xử lý trong phạm vi cần thiết để cung cấp dịch vụ, thực hiện thỏa thuận với người dùng, đáp ứng nghĩa vụ pháp lý
        hoặc trên cơ sở đồng ý hợp lệ của người dùng theo quy định pháp luật.
      </p>
      <Sub title="2.1. Vận hành tài khoản và chấm điểm">
        <Bullets items={[
          'Tạo lập và quản lý tài khoản người dùng.',
          'Xác thực đăng nhập và quản lý quyền truy cập các gói luyện thi.',
          'Lưu trữ lịch sử học tập và kết quả luyện tập.',
          'Cung cấp các tính năng luyện thi, chấm điểm và nhận xét tự động bằng trí tuệ nhân tạo (AI).',
        ]} />
      </Sub>
      <Sub title="2.2. Sử dụng trí tuệ nhân tạo để chấm điểm">
        <p>
          Nội dung bài viết Writing và bản ghi âm Speaking có thể được gửi đến Google Gemini API để xử lý và tạo kết quả đánh giá tự động.
          Bản ghi âm Speaking cũng có thể được gửi đến API chuyển giọng nói thành văn bản của Groq để tạo bản chép lời trong khi làm bài.
        </p>
        <p>
          Chúng tôi chỉ gửi những nội dung cần thiết cho chức năng chấm điểm kèm câu hỏi đề thi, không đính kèm địa chỉ email, mật khẩu
          hoặc thông tin thanh toán vào yêu cầu xử lý AI. Người dùng không nên đưa thông tin cá nhân nhạy cảm hoặc thông tin định danh không
          cần thiết vào nội dung gửi để chấm điểm.
        </p>
      </Sub>
      <Sub title="2.3. Gửi email giao dịch và thông báo hệ thống">
        <p>Chúng tôi chỉ sử dụng địa chỉ email của người dùng để gửi các thông báo cần thiết liên quan trực tiếp đến tài khoản và dịch vụ, bao gồm:</p>
        <Bullets items={[
          'Xác nhận đăng ký tài khoản.',
          'Khôi phục hoặc cấp lại mật khẩu, xác minh địa chỉ email.',
          'Xác nhận đơn hàng và trạng thái thanh toán.',
          'Thông báo thay đổi quan trọng về chính sách và điều khoản dịch vụ.',
          'Cảnh báo bảo mật và các thông báo cần thiết khác liên quan đến tài khoản.',
        ]} />
      </Sub>
      <Sub title="2.4. Gửi email quảng cáo và tiếp thị">
        <Bullets items={[
          'Website chỉ sử dụng địa chỉ email của người dùng để gửi thông tin quảng bá, giới thiệu sản phẩm, dịch vụ, chương trình ưu đãi hoặc nội dung tiếp thị khi người dùng đã chủ động đồng ý nhận những thông tin này (ô tích chọn riêng, không bắt buộc và không được đánh dấu sẵn, khi đăng ký hoặc trong trang hồ sơ). Không tích chọn ô này vẫn tạo và sử dụng tài khoản bình thường.',
          'Người dùng có quyền từ chối nhận email quảng cáo hoặc rút lại sự đồng ý bất cứ lúc nào, bằng cách bỏ tích chọn trong trang hồ sơ hoặc bấm liên kết hủy đăng ký ở cuối mỗi email quảng cáo. Khi nhận được yêu cầu từ chối, chúng tôi sẽ ngừng gửi các email quảng cáo, tiếp thị tương ứng.',
          'Website không cung cấp địa chỉ email của người dùng cho bên thứ ba để thực hiện hoạt động quảng cáo hoặc tiếp thị thương mại khi chưa có sự đồng ý của người dùng.',
        ]} />
      </Sub>
      <Sub title="2.5. Bảo mật và tuân thủ pháp luật">
        <Bullets items={[
          'Phát hiện và ngăn chặn hành vi gian lận, truy cập trái phép hoặc lạm dụng tài khoản.',
          'Bảo vệ hoạt động ổn định và an toàn của hệ thống.',
          'Thực hiện nghĩa vụ kế toán, thuế và các nghĩa vụ pháp lý khác.',
        ]} />
      </Sub>
    </Section>

    <Section title="3. Thời gian lưu trữ dữ liệu">
      <p>Chúng tôi chỉ lưu trữ dữ liệu trong khoảng thời gian cần thiết để thực hiện các mục đích đã nêu trong chính sách này hoặc theo thời hạn pháp luật yêu cầu.</p>
      <Sub title="3.1. Dữ liệu tài khoản và học tập">
        <p>
          Dữ liệu tài khoản, lịch sử làm bài, bài viết Writing, bản ghi âm Speaking và kết quả chấm điểm được lưu trữ trong thời gian tài khoản
          còn hoạt động hoặc cho đến khi người dùng yêu cầu xóa, trừ trường hợp pháp luật có quy định khác.
        </p>
      </Sub>
      <Sub title="3.2. Dữ liệu giao dịch">
        <p>
          Thông tin đơn hàng, giao dịch và chứng từ kế toán được lưu trữ theo thời hạn tương ứng với quy định pháp luật về kế toán, thuế và các
          quy định có liên quan. Đối với chứng từ kế toán sử dụng trực tiếp để ghi sổ kế toán và lập báo cáo tài chính, thời hạn lưu trữ thực hiện
          theo quy định pháp luật hiện hành, bao gồm thời hạn tối thiểu 10 năm trong trường hợp luật định.
        </p>
      </Sub>
      <Sub title="3.3. Dữ liệu kỹ thuật">
        <p>Cookie, dữ liệu phiên làm việc và thông tin kỹ thuật được lưu trữ theo thời hạn cần thiết cho mục đích bảo mật, vận hành và các thiết lập tương ứng của người dùng.</p>
      </Sub>
      <p>Khi dữ liệu không còn cần thiết cho mục đích xử lý và không có nghĩa vụ lưu trữ theo pháp luật, chúng tôi sẽ tiến hành xóa hoặc khử nhận dạng dữ liệu phù hợp.</p>
    </Section>

    <Section title="4. Các bên tiếp cận và chuyển dữ liệu ra nước ngoài">
      <p>Chúng tôi cam kết không bán, cho thuê hoặc trao đổi dữ liệu cá nhân của người dùng. Dữ liệu chỉ được tiếp cận hoặc xử lý bởi các bên có liên quan trực tiếp đến hoạt động cung cấp dịch vụ, bao gồm:</p>
      <Sub title="4.1. Nhân sự nội bộ">
        <p>Nhân sự phụ trách kỹ thuật, vận hành và chăm sóc khách hàng thuộc {BUSINESS.nameVi}, trong phạm vi nhiệm vụ được phân công.</p>
      </Sub>
      <Sub title="4.2. Đối tác hạ tầng công nghệ và thanh toán, bao gồm đối tác ở nước ngoài">
        <p>
          Để vận hành website, chúng tôi sử dụng các nhà cung cấp dịch vụ công nghệ và thanh toán dưới đây. Một số đối tác lưu trữ hoặc xử lý
          dữ liệu trên máy chủ đặt ngoài lãnh thổ Việt Nam, vì vậy việc sử dụng các dịch vụ này phát sinh hoạt động chuyển dữ liệu cá nhân ra
          nước ngoài. Các đối tác xử lý dữ liệu theo chỉ dẫn của chúng tôi, trong phạm vi dịch vụ được giao và theo điều khoản xử lý dữ liệu của
          họ; dữ liệu được truyền qua kết nối mã hóa (HTTPS/TLS). Chúng tôi thực hiện việc đánh giá tác động và thủ tục thông báo đối với hoạt
          động chuyển dữ liệu cá nhân ra nước ngoài theo quy định pháp luật Việt Nam.
        </p>
        <Table head={['Đối tác', 'Dịch vụ', 'Vai trò và dữ liệu']} rows={RECIPIENTS_VI} />
      </Sub>
      <Sub title="4.3. Cơ quan nhà nước có thẩm quyền">
        <p>Dữ liệu có thể được cung cấp cho cơ quan nhà nước có thẩm quyền khi có yêu cầu hợp pháp theo quy định pháp luật Việt Nam.</p>
      </Sub>
    </Section>

    <Section title="5. Quyền của người dùng và quy trình xóa dữ liệu cá nhân">
      <p>Theo quy định pháp luật về bảo vệ dữ liệu cá nhân, người dùng có các quyền sau:</p>
      <Sub title="5.1. Quyền được biết và truy cập">
        <p>Người dùng có quyền được thông báo về hoạt động thu thập, xử lý, lưu trữ và sử dụng dữ liệu cá nhân của mình và được xem dữ liệu đó.</p>
      </Sub>
      <Sub title="5.2. Quyền chỉnh sửa dữ liệu">
        <p>Người dùng có quyền tự cập nhật thông tin tài khoản hoặc yêu cầu chúng tôi chỉnh sửa dữ liệu cá nhân không chính xác.</p>
      </Sub>
      <Sub title="5.3. Quyền rút lại sự đồng ý">
        <p>
          Người dùng có quyền rút lại sự đồng ý đã cung cấp trước đó theo quy định pháp luật. Việc rút lại sự đồng ý không làm ảnh hưởng đến tính
          hợp pháp của hoạt động xử lý dữ liệu đã thực hiện trước thời điểm rút lại. Đối với các dữ liệu cần thiết để vận hành tài khoản và cung cấp
          dịch vụ, việc rút lại sự đồng ý hoặc yêu cầu ngừng xử lý có thể khiến một số tính năng không thể tiếp tục hoạt động.
        </p>
      </Sub>
      <Sub title="5.4. Quyền hạn chế và phản đối xử lý dữ liệu">
        <p>Người dùng có quyền yêu cầu hạn chế hoặc phản đối việc xử lý dữ liệu cá nhân theo các điều kiện và trường hợp được pháp luật quy định.</p>
      </Sub>
      <Sub title="5.5. Quyền yêu cầu cung cấp dữ liệu">
        <p>Người dùng có quyền yêu cầu cung cấp bản sao dữ liệu cá nhân của mình theo quy định pháp luật.</p>
      </Sub>
      <Sub title="5.6. Quyền yêu cầu xóa dữ liệu cá nhân">
        <p>Người dùng có thể yêu cầu xóa tài khoản và dữ liệu cá nhân thông qua:</p>
        <Bullets items={[
          <><strong>Email:</strong> <EmailLink /></>,
          <><strong>WhatsApp:</strong> <WhatsAppLink /></>,
        ]} />
        <p>Quy trình thực hiện:</p>
        <Bullets items={[
          'Người dùng gửi yêu cầu xóa dữ liệu, kèm thông tin cần thiết để xác minh quyền sở hữu tài khoản.',
          'Chúng tôi tiếp nhận và xác minh yêu cầu nhằm tránh việc xóa dữ liệu trái phép.',
          'Sau khi xác minh thành công, chúng tôi tiến hành xóa dữ liệu tài khoản, lịch sử làm bài, bài viết Writing, bản ghi âm Speaking và các dữ liệu liên quan thuộc phạm vi có thể xóa.',
          'Chúng tôi đặt mục tiêu hoàn tất việc xóa dữ liệu khỏi hệ thống vận hành trong vòng 72 giờ kể từ khi xác minh thành công, nếu không có trở ngại kỹ thuật hoặc nghĩa vụ pháp lý cần tiếp tục lưu trữ.',
          'Người dùng được thông báo về kết quả xử lý qua email.',
        ]} />
        <p>
          Đối với dữ liệu được lưu trong bản sao lưu hoặc hệ thống của nhà cung cấp dịch vụ, việc xóa được thực hiện theo khả năng kỹ thuật, quy
          trình của nhà cung cấp và các nghĩa vụ pháp lý liên quan. Trong thời gian chưa thể xóa hoàn toàn, dữ liệu sẽ được bảo vệ và hạn chế xử lý.
        </p>
      </Sub>
      <Sub title="5.7. Các trường hợp không thể xóa dữ liệu ngay">
        <p>Yêu cầu xóa dữ liệu có thể không được thực hiện đối với phần dữ liệu thuộc trường hợp pháp luật yêu cầu tiếp tục lưu trữ hoặc thuộc trường hợp không được xóa. Ví dụ:</p>
        <Bullets items={[
          'Chứng từ kế toán, hóa đơn và tài liệu cần thiết phục vụ nghĩa vụ thuế.',
          'Dữ liệu phải lưu trữ theo yêu cầu hợp pháp của cơ quan nhà nước có thẩm quyền.',
          'Các trường hợp ngoại lệ khác theo quy định pháp luật.',
        ]} />
        <p>Trong những trường hợp này, chúng tôi sẽ thông báo lý do cho người dùng và chỉ tiếp tục lưu trữ, xử lý dữ liệu trong phạm vi cần thiết và được pháp luật cho phép.</p>
      </Sub>
      <Sub title="5.8. Thời hạn tiếp nhận và thực hiện yêu cầu">
        <p>
          Chúng tôi tiếp nhận, phản hồi và thực hiện các yêu cầu của người dùng theo thời hạn tương ứng được quy định tại Nghị định 356/2025/NĐ-CP
          và pháp luật hiện hành. Cam kết xử lý trong vòng 72 giờ tại mục 5.6 là mục tiêu dịch vụ của chúng tôi, không thay thế hoặc làm giảm các
          quyền và nghĩa vụ pháp lý tương ứng.
        </p>
      </Sub>
      <Sub title="5.9. Bảo vệ dữ liệu cá nhân của trẻ em">
        <p>
          Dịch vụ dành cho người dùng từ đủ 16 tuổi trở lên. Người dùng dưới 16 tuổi chỉ được sử dụng khi có sự đồng ý của cha, mẹ hoặc người
          đại diện theo pháp luật; cha, mẹ hoặc người đại diện theo pháp luật thực hiện việc đồng ý và các quyền liên quan theo quy định. Đối với
          trường hợp pháp luật yêu cầu sự đồng ý của cả trẻ em và người đại diện theo pháp luật, chúng tôi sẽ thực hiện đầy đủ các yêu cầu đó.
          Nếu phát hiện trẻ em cung cấp dữ liệu mà không có sự đồng ý hợp lệ, vui lòng liên hệ để chúng tôi xóa dữ liệu.
        </p>
      </Sub>
    </Section>

    <Section title="6. Sử dụng cookie và bộ nhớ trình duyệt">
      <p>Website sử dụng cookie và bộ nhớ cục bộ (Local Storage) nhằm phục vụ các hoạt động cần thiết như:</p>
      <Bullets items={[
        'Duy trì phiên đăng nhập.',
        'Ghi nhớ trạng thái tài khoản và thiết lập người dùng.',
        'Lưu tạm bài làm đang thực hiện.',
        'Hỗ trợ bảo mật và phát hiện hành vi truy cập bất thường.',
      ]} />
      <p>Website không sử dụng cookie quảng cáo hoặc cookie theo dõi của bên thứ ba.</p>
      <p>Người dùng có thể quản lý hoặc xóa cookie thông qua cài đặt trình duyệt. Việc tắt cookie thiết yếu hoặc xóa dữ liệu Local Storage có thể làm gián đoạn đăng nhập, mất thiết lập cá nhân hoặc làm mất bài làm chưa được gửi lên hệ thống.</p>
    </Section>

    <Section title="7. Biện pháp bảo vệ dữ liệu và xử lý sự cố">
      <p>Chúng tôi áp dụng các biện pháp kỹ thuật và tổ chức phù hợp để bảo vệ dữ liệu cá nhân, bao gồm:</p>
      <Bullets items={[
        'Sử dụng giao thức HTTPS/TLS để mã hóa dữ liệu trong quá trình truyền tải.',
        'Phân quyền truy cập dữ liệu theo chức năng và nhiệm vụ.',
        'Mã hóa một chiều (hash) mật khẩu và áp dụng các biện pháp ngăn chặn truy cập trái phép tài khoản.',
        'Lưu bản ghi âm Speaking ở chế độ riêng tư, chỉ chủ tài khoản nghe lại được thông qua máy chủ của chúng tôi.',
        'Thực hiện sao lưu dữ liệu và các biện pháp phục hồi hệ thống phù hợp.',
      ]} />
      <p>Trong trường hợp phát hiện sự cố vi phạm dữ liệu cá nhân, chúng tôi sẽ triển khai các biện pháp cần thiết để ngăn chặn, giảm thiểu thiệt hại và khắc phục sự cố.</p>
      <p>
        Chúng tôi thực hiện nghĩa vụ thông báo cho cơ quan có thẩm quyền trong thời hạn và trường hợp được pháp luật quy định, bao gồm thời hạn
        72 giờ khi thuộc trường hợp phải thông báo trong thời hạn này. Người dùng bị ảnh hưởng sẽ được thông báo khi pháp luật yêu cầu hoặc khi
        cần thiết để bảo vệ quyền và lợi ích hợp pháp của họ.
      </p>
    </Section>

    <Section title="8. Thông tin đơn vị kiểm soát dữ liệu và giải quyết khiếu nại">
      <Bullets items={[
        <><strong>Đơn vị sở hữu và kiểm soát dữ liệu:</strong> {BUSINESS.nameVi}</>,
        <><strong>Chủ hộ kinh doanh:</strong> {BUSINESS.ownerVi}</>,
        <><strong>Mã số thuế / Số đăng ký kinh doanh:</strong> {BUSINESS.taxId}</>,
        <><strong>Địa chỉ:</strong> {BUSINESS.addressVi}</>,
        <><strong>Email tiếp nhận yêu cầu và khiếu nại:</strong> <EmailLink /></>,
        <><strong>WhatsApp:</strong> <WhatsAppLink /></>,
      ]} />
      <p>
        Mọi phản ánh về bảo mật dữ liệu sẽ được tiếp nhận, kiểm tra và phản hồi hướng giải quyết trong vòng 07 ngày làm việc kể từ ngày nhận được
        thông tin đầy đủ. Đối với các yêu cầu thực hiện quyền của chủ thể dữ liệu cá nhân, thời hạn xử lý sẽ tuân theo quy định pháp luật tương ứng.
      </p>
    </Section>

    <Section title="9. Thay đổi chính sách bảo mật">
      <p>
        Chúng tôi có thể cập nhật chính sách này khi có thay đổi về hoạt động vận hành, tính năng dịch vụ, công nghệ xử lý dữ liệu hoặc quy định
        pháp luật. Những thay đổi quan trọng sẽ được thông báo trên website hoặc thông qua các phương thức liên hệ phù hợp. Phiên bản mới sẽ được
        công bố kèm theo ngày cập nhật để người dùng có thể theo dõi.
      </p>
    </Section>

    <Section title="10. Tuyên bố miễn trừ">
      <p>Website được phát triển độc lập, không liên kết, không được bảo trợ và không có quan hệ chính thức với bất kỳ tổ chức giáo dục nào.</p>
    </Section>

    <p className="text-gray-700 mt-8">
      Chúng tôi trân trọng quyền riêng tư của bạn và cam kết sử dụng dữ liệu cá nhân một cách có trách nhiệm, minh bạch và phù hợp với mục đích cung cấp dịch vụ.
    </p>
  </>
);

const LangButton = ({ active, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`px-3 py-1.5 text-sm rounded-md transition-colors ${active ? 'bg-white text-[#2b5356] font-semibold shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
  >
    {children}
  </button>
);

const PrivacyPolicy = () => {
  const location = useLocation();
  const [lang, setLang] = useState(() => (new URLSearchParams(location.search).get('lang') === 'vi' ? 'vi' : 'en'));

  useEffect(() => {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'vi' || q === 'en') setLang(q);
  }, [location.search]);

  return (
    <PolicyLayout
      title={lang === 'vi' ? 'Chính sách bảo mật và bảo vệ dữ liệu cá nhân' : 'Privacy and Personal Data Protection Policy'}
      seoTitle="Privacy Policy | ieltscomputertest.com"
      seoDescription="How ieltscomputertest.com collects, uses, stores, transfers and deletes personal data under Vietnam's Law on Personal Data Protection No. 91/2025/QH15."
      path="/privacy-policy"
    >
      <div className="flex justify-end mb-4">
        <div className="inline-flex gap-1 p-1 bg-gray-100 rounded-lg" role="group" aria-label="Language">
          <LangButton active={lang === 'en'} onClick={() => setLang('en')}>English</LangButton>
          <LangButton active={lang === 'vi'} onClick={() => setLang('vi')}>Tiếng Việt</LangButton>
        </div>
      </div>
      {lang === 'vi' ? <PolicyVI /> : <PolicyEN />}
    </PolicyLayout>
  );
};

export default PrivacyPolicy;
