'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';
import Link from 'next/link';
import JSZip from 'jszip';

interface Talent {
  id: string;
  name: string;
  age: number;
  dob: string;
  gender: string;
  job: string;
  country: string;
  religion: string;
  salary: number;
  experience: string;
  maritalStatus: string;
  workerType: string;
  pic: string;
  cv: string;
  createdAt?: string;
  updatedAt?: string;
}

interface Lead {
  id: number;
  source: string;
  action: string;
  time: string;
}

interface Toast {
  id: number;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  title?: string;
}

const jobOptions = [
  'Driver', 'Baby sitting', 'Nurse', 'Cook', 'Domestic Worker', 'Teacher', 'House Maid', 'Caregiver'
];

const countryOptions = [
  'Indonesia', 'Sri Lanka', 'Philippines', 'Bangladesh', 'India', 'Ethiopia', 'Kenya', 'Uganda'
];

const experienceOptions = [
  '0-1 Year', '1-2 Years', '2-3 Years', '3-4 Years', '4-5 Years', '5-7 Years', '7-10 Years', '10+ Years'
];

const maritalStatusOptions = ['Single', 'Married', 'Divorced', 'Widowed'];

const workerTypeOptions = ['Recruitment Workers', 'Returned Housemaids'];


const translations = {
  en: {
    staffAuth: 'Staff Authentication', restricted: 'Restricted access for ZOD Manpower Admins',
    username: 'Email', password: 'Password', enterAdmin: 'name@example.com',
    logIn: 'Log in', loggingIn: 'Logging in...', loginWelcome: 'Welcome back!', loginFailed: 'Wrong email or password.',
    loginUnavailable: 'Could not log in. Please try again shortly.', logoutFailed: 'Could not log out. Please try again.',
    staffPortal: 'Staff Portal', logout: 'Logout', totalCandidates: 'Total Candidates', webLeads: 'Web Leads',
    visitorLogs: 'Visitor Logs',
    newCandidate: 'New Candidate', editCandidate: 'Edit:', fullName: 'Full Name', dob: 'Date of Birth', gender: 'Gender',
    jobDesignation: 'Job Designation', country: 'Country', religion: 'Religion', salaryQAR: 'Salary (QAR)',
    photo: 'Photo', cvUpload: 'CV (PDF/Image)', saveRecord: 'Save Candidate Record',
    candidateDetails: 'Candidate Details', position: 'Position', salary: 'Salary', actions: 'Actions',
    realtimeLogs: 'Real-time Activity Logs', clearLogs: 'Clear All Logs',
    trafficSource: 'Traffic Source', actionTaken: 'Action Taken', timeLocal: 'Time (Local)',
    confirmDelete: 'Confirm Deletion', deleteMsg: 'Are you sure you want to delete this candidate?',
    cancel: 'Cancel', yesDelete: 'Yes, Delete',
    experience: 'Experience',
    backToHome: 'Back to Home', maritalStatus: 'Marital Status',
    candidateAdded: 'Candidate Added Successfully!', candidateUpdated: 'Candidate Updated Successfully!', candidateDeleted: 'Candidate Deleted Successfully!',
    errorOccurred: 'An error occurred',
    workerType: 'Worker Type', recruitmentWorkers: 'Recruitment Workers', returnedHousemaidsType: 'Returned Housemaids',
    adminSearch: 'Search Candidates...',
    workerTypeColumn: 'Worker Type',
    clearAllCVs: 'Clear All CVs',
    confirmClearCVs: 'Are you sure? This will remove all CV links from all candidates.',
    downloadCVs: 'Download CVs (ZIP)',
    selectCountry: 'Select Country',
    selectJob: 'Select Job Title',
    selectWorkerType: 'Select Worker Type',
    filterResults: 'Filter Results',
    downloading: 'Downloading...',
    noCandidatesFound: 'No candidates found for selected filters',
    adminDashboard: 'Admin Dashboard',
    totalCountries: 'Total Countries',
    totalJobs: 'Total Jobs',
    filterAndDownload: 'Filter & Download CVs',
    downloadSelected: 'Download Selected CVs as ZIP',
    allWorkerTypes: 'All Worker Types',
  },
  ar: {
    staffAuth: 'مصادقة الموظفين', restricted: 'دخول مقيد لمشرفي زود مان باور',
    username: 'البريد الإلكتروني', password: 'كلمة المرور', enterAdmin: 'name@example.com',
    logIn: 'تسجيل الدخول', loggingIn: 'جارٍ تسجيل الدخول...', loginWelcome: 'مرحبًا بعودتك!', loginFailed: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
    loginUnavailable: 'تعذر تسجيل الدخول. حاول مرة أخرى بعد قليل.', logoutFailed: 'تعذر تسجيل الخروج. حاول مرة أخرى.',
    staffPortal: 'بوابة الموظفين', logout: 'تسجيل الخروج', totalCandidates: 'إجمالي المرشحين',
    webLeads: 'طلبات الويب',
    visitorLogs: 'سجلات الزوار',
    newCandidate: 'مرشح جديد', editCandidate: 'تعديل:', fullName: 'الاسم الكامل', dob: 'تاريخ الميلاد', gender: 'الجنس',
    jobDesignation: 'المسمى الوظيفي', country: 'البلد', religion: 'الدين', salaryQAR: 'الراتب (ريال قطري)',
    photo: 'الصورة', cvUpload: 'السيرة الذاتية', saveRecord: 'حفظ بيانات المرشح',
    candidateDetails: 'تفاصيل المرشح', position: 'الوظيفة', salary: 'الراتب', actions: 'إجراءات',
    realtimeLogs: 'سجلات النشاط', clearLogs: 'مسح جميع السجلات',
    trafficSource: 'مصدر الزيارة', actionTaken: 'الإجراء المتخذ', timeLocal: 'الوقت',
    confirmDelete: 'تأكيد الحذف', deleteMsg: 'هل أنت متأكد من حذف هذا المرشح؟',
    cancel: 'إلغاء', yesDelete: 'نعم، احذف',
    experience: 'الخبرة',
    backToHome: 'العودة إلى الرئيسية', maritalStatus: 'الحالة الاجتماعية',
    candidateAdded: 'تم إضافة المرشح بنجاح!', candidateUpdated: 'تم تحديث المرشح بنجاح!', candidateDeleted: 'تم حذف المرشح بنجاح!',
    errorOccurred: 'حدث خطأ',
    workerType: 'نوع العامل', recruitmentWorkers: 'عمال التوظيف', returnedHousemaidsType: 'خادمات عائدات',
    adminSearch: 'ابحث عن مرشحين...',
    workerTypeColumn: 'نوع العامل',
    clearAllCVs: 'مسح جميع السير الذاتية',
    confirmClearCVs: 'هل أنت متأكد؟ سيؤدي هذا إلى إزالة جميع روابط السيرة الذاتية من جميع المرشحين.',
    downloadCVs: 'تحميل السير الذاتية (ZIP)',
    selectCountry: 'اختر الدولة',
    selectJob: 'اختر المسمى الوظيفي',
    selectWorkerType: 'اختر نوع العامل',
    filterResults: 'تصفية النتائج',
    downloading: 'جاري التحميل...',
    noCandidatesFound: 'لم يتم العثور على مرشحين',
    adminDashboard: 'لوحة تحكم المشرف',
    totalCountries: 'إجمالي الدول',
    totalJobs: 'إجمالي الوظائف',
    filterAndDownload: 'تصفية وتحميل السير الذاتية',
    downloadSelected: 'تحميل السير الذاتية المحددة كملف ZIP',
    allWorkerTypes: 'جميع أنواع العمال',
  }
};

const ToastNotification = ({ toast, onClose }: { toast: Toast; onClose: (id: number) => void }) => {
  useEffect(() => {
    const timer = setTimeout(() => onClose(toast.id), 3000);
    return () => clearTimeout(timer);
  }, [toast.id, onClose]);

  const getIcon = () => {
    switch (toast.type) {
      case 'success': return 'fa-circle-check';
      case 'error': return 'fa-circle-exclamation';
      case 'warning': return 'fa-triangle-exclamation';
      default: return 'fa-circle-info';
    }
  };

  const getBgColor = () => {
    switch (toast.type) {
      case 'success': return 'bg-gradient-to-r from-green-500 to-green-600';
      case 'error': return 'bg-gradient-to-r from-red-500 to-red-600';
      case 'warning': return 'bg-gradient-to-r from-amber-500 to-amber-600';
      default: return 'bg-gradient-to-r from-blue-500 to-blue-600';
    }
  };

  return (
    <div className={`fixed top-20 right-4 z-[200] animate-slide-in-right ${toast.type === 'error' ? 'animate-shake' : ''}`}>
      <div className={`${getBgColor()} text-white rounded-xl shadow-2xl p-4 min-w-[280px] max-w-md flex items-start gap-3 backdrop-blur-sm`}>
        <div className="flex-shrink-0">
          <i className={`fa-solid ${getIcon()} text-xl`}></i>
        </div>
        <div className="flex-1">
          {toast.title && <h4 className="font-bold text-sm mb-1">{toast.title}</h4>}
          <p className="text-sm opacity-90">{toast.message}</p>
        </div>
        <button onClick={() => onClose(toast.id)} className="flex-shrink-0 text-white/70 hover:text-white transition-colors">
          <i className="fa-solid fa-xmark text-lg"></i>
        </button>
      </div>
    </div>
  );
};

export default function AdminPage() {
  const [language, setLanguage] = useState<'en' | 'ar'>('en');
  const t = translations[language];
  const [talents, setTalents] = useState<Talent[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [checkingSession, setCheckingSession] = useState(true);
  const [adminActive, setAdminActive] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'candidates' | 'leads' | 'download'>('candidates');
  const [editTalent, setEditTalent] = useState<Talent | null>(null);
  const [adminSearchQuery, setAdminSearchQuery] = useState('');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [calculatedAge, setCalculatedAge] = useState<number | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Download filter states
  const [downloadCountry, setDownloadCountry] = useState<string>('');
  const [downloadJob, setDownloadJob] = useState<string>('');
  const [downloadWorkerType, setDownloadWorkerType] = useState<string>('');
  const [filteredDownloadResults, setFilteredDownloadResults] = useState<Talent[]>([]);
  const [showFilterResults, setShowFilterResults] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);


  const nameRef = useRef<HTMLInputElement>(null);
  const dobRef = useRef<HTMLInputElement>(null);
  const genderRef = useRef<HTMLSelectElement>(null);
  const jobRef = useRef<HTMLSelectElement>(null);
  const countryRef = useRef<HTMLSelectElement>(null);
  const religionRef = useRef<HTMLSelectElement>(null);
  const salaryRef = useRef<HTMLInputElement>(null);
  const experienceRef = useRef<HTMLSelectElement>(null);
  const maritalStatusRef = useRef<HTMLSelectElement>(null);
  const workerTypeRef = useRef<HTMLSelectElement>(null);
  const picRef = useRef<HTMLInputElement>(null);
  const cvRef = useRef<HTMLInputElement>(null);

  const addToast = (type: Toast['type'], message: string, title?: string) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, message, title }]);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const calculateAge = (dob: string) => {
    if (!dob) return null;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleDobChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const age = calculateAge(e.target.value);
    setCalculatedAge(age);
  };

  const fetchTalents = useCallback(async () => {
    try {
      const res = await fetch('/api/talents');
      const data = await res.json();
      setTalents(data);
    } catch (err) {
      console.error('Fetch error', err);
      addToast('error', t.errorOccurred, 'Network Error');
    }
  }, [t]);

  useEffect(() => {
    if (adminActive) fetchTalents();
  }, [adminActive, fetchTalents]);

  const loadLeads = () => {
    const stored = localStorage.getItem('zod_activity_leads');
    if (stored) setLeads(JSON.parse(stored));
  };

  const trackLead = (source: string, action: string) => {
    const newLead = { id: Date.now(), source, action, time: new Date().toLocaleTimeString() };
    setLeads((prev) => {
      const updated = [newLead, ...prev].slice(0, 50);
      localStorage.setItem('zod_activity_leads', JSON.stringify(updated));
      return updated;
    });
  };

  const clearLeads = () => {
    if (confirm(t.clearLogs)) { setLeads([]); localStorage.setItem('zod_activity_leads', '[]'); addToast('info', 'Logs cleared successfully'); }
  };

  const clearAllCVs = async () => {
    if (!confirm(t.confirmClearCVs)) return;
    try {
      const res = await fetch('/api/talents/clear-cvs', { method: 'POST' });
      if (res.ok) {
        await fetchTalents();
        addToast('success', 'All CVs cleared successfully!', 'CV Clear');
      } else {
        addToast('error', 'Failed to clear CVs', 'Error');
      }
    } catch {
      addToast('error', 'Network error', 'Error');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData();
    if (editTalent) formData.append('id', editTalent.id);
    formData.append('name', nameRef.current!.value);
    formData.append('dob', dobRef.current!.value);
    formData.append('age', String(calculatedAge || 0));
    formData.append('gender', genderRef.current!.value);
    formData.append('job', jobRef.current!.value);
    formData.append('country', countryRef.current!.value);
    formData.append('religion', religionRef.current!.value);
    formData.append('salary', salaryRef.current!.value);
    formData.append('experience', experienceRef.current!.value);
    formData.append('maritalStatus', maritalStatusRef.current!.value);
    formData.append('workerType', workerTypeRef.current!.value);
    if (picRef.current?.files?.[0]) formData.append('tPic', picRef.current.files[0]);
    if (cvRef.current?.files?.[0]) formData.append('tCv', cvRef.current.files[0]);
    try {
      const res = await fetch('/api/talents', { method: 'POST', body: formData });
      if (res.ok) { 
        resetForm(); 
        await fetchTalents(); 
        addToast('success', editTalent ? t.candidateUpdated : t.candidateAdded, 'Success');
      }
      else { const err = await res.json(); addToast('error', err.error || t.errorOccurred, 'Error'); }
    } catch { 
      addToast('error', 'Network error. Please try again.', 'Connection Error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setEditTalent(null);
    setCalculatedAge(null);
    if (nameRef.current) nameRef.current.value = '';
    if (dobRef.current) dobRef.current.value = '';
    if (genderRef.current) genderRef.current.value = 'Male';
    if (jobRef.current) jobRef.current.value = jobOptions[0];
    if (countryRef.current) countryRef.current.value = countryOptions[0];
    if (religionRef.current) religionRef.current.value = 'Muslim';
    if (salaryRef.current) salaryRef.current.value = '0';
    if (experienceRef.current) experienceRef.current.value = experienceOptions[0];
    if (maritalStatusRef.current) maritalStatusRef.current.value = maritalStatusOptions[0];
    if (workerTypeRef.current) workerTypeRef.current.value = workerTypeOptions[0];
    if (picRef.current) picRef.current.value = '';
    if (cvRef.current) cvRef.current.value = '';
  };

  const editHandler = (talent: Talent) => {
    setEditTalent(talent);
    setCalculatedAge(talent.age);
    if (nameRef.current) nameRef.current.value = talent.name;
    if (dobRef.current) dobRef.current.value = talent.dob || '';
    if (genderRef.current) genderRef.current.value = talent.gender;
    if (jobRef.current) jobRef.current.value = talent.job;
    if (countryRef.current) countryRef.current.value = talent.country;
    if (religionRef.current) religionRef.current.value = talent.religion || 'Muslim';
    if (salaryRef.current) salaryRef.current.value = String(talent.salary || 0);
    if (experienceRef.current) experienceRef.current.value = talent.experience || experienceOptions[0];
    if (maritalStatusRef.current) maritalStatusRef.current.value = talent.maritalStatus || maritalStatusOptions[0];
    if (workerTypeRef.current) workerTypeRef.current.value = talent.workerType || workerTypeOptions[0];
    window.scrollTo({ top: 0, behavior: 'smooth' });
    addToast('info', `Editing ${talent.name}`, 'Edit Mode');
  };

  const confirmDelete = (id: string) => { setDeleteTargetId(id); setDeleteModalOpen(true); };

  const performDelete = async () => {
    if (!deleteTargetId) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/talents/${deleteTargetId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      await fetchTalents();
      addToast('success', t.candidateDeleted, 'Deleted');
    } catch (err) {
      addToast('error', t.errorOccurred, 'Delete Failed');
    } finally {
      setDeleteModalOpen(false);
      setDeleteTargetId(null);
      setIsDeleting(false);
    }
  };

  // Restore the admin view after a page reload if the login is still valid.
  useEffect(() => {
    fetch('/api/admin/session', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => { if (data.admin) setAdminActive(true); })
      .catch(() => {})
      .finally(() => setCheckingSession(false));
  }, []);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = new FormData(form);
    setIsLoggingIn(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: fields.get('email'), password: fields.get('password') }),
      });
      if (res.ok) {
        setAdminActive(true);
        addToast('success', t.loginWelcome);
      } else {
        addToast('error', res.status === 401 ? t.loginFailed : t.loginUnavailable);
        (form.elements.namedItem('password') as HTMLInputElement).value = '';
      }
    } catch {
      addToast('error', t.loginUnavailable);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/admin/logout', { method: 'POST' });
      if (!res.ok) throw new Error('Logout failed');
      setAdminActive(false);
    } catch {
      addToast('error', t.logoutFailed);
    }
  };

  useEffect(() => {
    loadLeads();
    // Use the language the visitor already has on the website.
    if (document.documentElement.lang === 'ar') setLanguage('ar');
  }, []);

  const escapeHtml = (str: string) => str.replace(/[&<>]/g, (m) => (m === '&' ? '&amp;' : m === '<' ? '&lt;' : '&gt;'));

  const adminFilteredTalents = talents.filter((tal) => {
    const matchSearch = adminSearchQuery === '' || 
      tal.name.toLowerCase().includes(adminSearchQuery.toLowerCase()) ||
      tal.job.toLowerCase().includes(adminSearchQuery.toLowerCase()) ||
      tal.country.toLowerCase().includes(adminSearchQuery.toLowerCase());
    return matchSearch;
  });

  const handleApplyFilter = () => {
    let filtered = [...talents];
    if (downloadCountry) {
      filtered = filtered.filter(t => t.country === downloadCountry);
    }
    if (downloadJob) {
      filtered = filtered.filter(t => t.job === downloadJob);
    }
    if (downloadWorkerType) {
      filtered = filtered.filter(t => t.workerType === downloadWorkerType);
    }
    setFilteredDownloadResults(filtered);
    setShowFilterResults(true);
    if (filtered.length === 0) {
      addToast('warning', t.noCandidatesFound, 'Filter Results');
    } else {
      addToast('success', `Found ${filtered.length} candidate(s)`, 'Filter Applied');
    }
  };

  const handleDownloadZIP = async () => {
    if (filteredDownloadResults.length === 0) {
      addToast('error', t.noCandidatesFound, 'Download Failed');
      return;
    }

    setIsDownloading(true);
    const zip = new JSZip();

    try {
      for (const candidate of filteredDownloadResults) {
        if (candidate.cv) {
          try {
            const response = await fetch(candidate.cv);
            const blob = await response.blob();
            const extension = candidate.cv.split('.').pop() || 'pdf';
            const fileName = `${candidate.name.replace(/[^a-zA-Z0-9]/g, '_')}_${candidate.country}_${candidate.job}.${extension}`;
            zip.file(fileName, blob);
          } catch (err) {
            console.error(`Failed to download CV for ${candidate.name}:`, err);
          }
        }
      }

      const date = new Date();
      const formattedDate = `${date.getFullYear()}-${date.getMonth()+1}-${date.getDate()}_${date.getHours()}-${date.getMinutes()}-${date.getSeconds()}`;
      const zipFileName = `${downloadCountry || 'AllCountries'}_${downloadJob || 'AllJobs'}_${downloadWorkerType || 'AllTypes'}_${formattedDate}.zip`;
      
      const content = await zip.generateAsync({ type: 'blob' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(content);
      link.href = url;
      link.download = zipFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      addToast('success', `Downloaded ${filteredDownloadResults.length} CV(s) as ZIP`, 'Download Complete');
      trackLead('Admin', `Downloaded ZIP: ${zipFileName}`);
    } catch (error) {
      console.error('ZIP creation failed:', error);
      addToast('error', 'Failed to create ZIP file', 'Download Failed');
    } finally {
      setIsDownloading(false);
    }
  };

  const isRTL = language === 'ar';
  const dir = isRTL ? 'rtl' : 'ltr';

  return (
    <div dir={dir} className={isRTL ? 'rtl' : 'ltr'}>
      <style>{`
        @keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        .animate-slide-in-right { animation: slideInRight 0.3s ease-out; }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
        .animate-shake { animation: shake 0.3s ease-in-out; }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in-up { animation: fadeInUp 0.6s ease-out; }
      `}</style>

      <div className="fixed top-16 right-0 z-[200] space-y-3">
        {toasts.map(toast => (
          <ToastNotification key={toast.id} toast={toast} onClose={removeToast} />
        ))}
      </div>

      {!checkingSession && !adminActive && (
        <div className="min-h-screen bg-[#1b1650] flex items-center justify-center p-4">
          <div className="bg-white p-6 md:p-10 rounded-[1.5rem] md:rounded-[2.5rem] w-full max-w-md shadow-2xl relative border">
            <Link href="/" className="inline-block mb-6 text-sm font-semibold text-[#1b1650] underline underline-offset-4">{t.backToHome}</Link>
            <div className="text-center mb-6 md:mb-8"><img src="/site/logo.webp" alt="" className="h-20 mx-auto mb-4" /><h2 className="text-2xl font-bold text-slate-900">{t.staffAuth}</h2><p className="text-sm text-gray-500">{t.restricted}</p></div>
            <form onSubmit={handleLogin} className="space-y-5">
              <div><label htmlFor="adminUser" className="text-xs font-bold uppercase text-gray-600 ml-1">{t.username}</label><input type="email" id="adminUser" name="email" placeholder={t.enterAdmin} autoComplete="username" className="w-full p-4 bg-gray-50 border rounded-2xl outline-none focus:ring-2 focus:ring-[#1b1650]" required /></div>
              <div><label htmlFor="adminPass" className="text-xs font-bold uppercase text-gray-600 ml-1">{t.password}</label><input type="password" id="adminPass" name="password" placeholder="••••••••" autoComplete="current-password" className="w-full p-4 bg-gray-50 border rounded-2xl outline-none focus:ring-2 focus:ring-[#1b1650]" required /></div>
              <button type="submit" disabled={isLoggingIn} className="w-full py-4 bg-[#1b1650] text-white font-bold rounded-2xl hover:bg-[#2d2675] transition shadow-lg disabled:opacity-60">{isLoggingIn ? t.loggingIn : t.logIn}</button>
            </form>
          </div>
        </div>
      )}

      {deleteModalOpen && (
        <div className="fixed inset-0 bg-black/70 z-[150] flex items-center justify-center backdrop-blur-sm p-4 animate-fade-in-up">
          <div className="bg-white p-6 md:p-8 rounded-xl md:rounded-2xl max-w-md w-full shadow-2xl">
            <div className="text-center"><div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4 animate-pulse"><i className="fa-solid fa-trash-can text-red-600 text-xl"></i></div><h3 className="text-lg font-bold text-slate-900 mb-2">{t.confirmDelete}</h3><p className="text-sm text-gray-500 mb-6">{t.deleteMsg}</p><div className="flex gap-3 justify-center"><button onClick={() => setDeleteModalOpen(false)} className="px-4 py-2 bg-gray-200 rounded-lg font-medium hover:bg-gray-300">{t.cancel}</button><button onClick={performDelete} disabled={isDeleting} className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 disabled:opacity-50">{isDeleting ? <i className="fa-solid fa-spinner fa-spin mr-1"></i> : null}{t.yesDelete}</button></div></div>
          </div>
        </div>
      )}

      {adminActive && (
        <div className="admin-section min-h-screen bg-gray-50 pb-16 md:pb-20">
          <div className="bg-gradient-to-r from-[#1b1650] to-[#2d2675] text-white py-8 md:py-12 px-4 md:px-6 mb-6 md:mb-8">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">{t.adminDashboard}</h2>
              <p className="text-white/70 text-sm">Welcome back, Admin. Here's your recruitment overview.</p>
            </div>
          </div>

          <nav className="bg-white border-b px-4 md:px-6 py-3 md:py-4 mb-6 md:mb-10 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto flex justify-between items-center flex-wrap gap-3">
              <div className="flex items-center space-x-2 md:space-x-3">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-[#1b1650] rounded-lg flex items-center justify-center text-white"><i className="fa-solid fa-gears text-[8px] md:text-[10px]"></i></div>
                <span className="font-bold text-xs md:text-sm tracking-widest uppercase text-slate-900">{t.staffPortal}</span>
              </div>
              <div className="flex gap-2 flex-wrap">
                <button onClick={() => setActiveTab('candidates')} className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-[10px] md:text-xs font-bold transition-all duration-300 ${activeTab === 'candidates' ? 'bg-[#1b1650] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}><i className="fa-solid fa-users mr-1"></i> Candidates</button>
                <button onClick={() => setActiveTab('download')} className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-[10px] md:text-xs font-bold transition-all duration-300 ${activeTab === 'download' ? 'bg-[#1b1650] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}><i className="fa-solid fa-download mr-1"></i> {t.downloadCVs}</button>
                <button onClick={() => setActiveTab('leads')} className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-[10px] md:text-xs font-bold transition-all duration-300 ${activeTab === 'leads' ? 'bg-[#1b1650] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}><i className="fa-solid fa-chart-line mr-1"></i> {t.visitorLogs}</button>
                <button onClick={clearAllCVs} className="bg-orange-600 hover:bg-orange-700 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-[10px] md:text-xs font-bold transition-all duration-300 hover:scale-105"><i className="fa-solid fa-trash-alt mr-1"></i> {t.clearAllCVs}</button>
                <button onClick={handleLogout} className="bg-red-600 text-white px-4 md:px-6 py-1.5 md:py-2 rounded-lg md:rounded-xl text-[8px] md:text-[10px] font-bold uppercase tracking-widest shadow-lg hover:bg-red-700 transition-all duration-300 hover:scale-105">{t.logout}</button>
              </div>
            </div>
          </nav>

          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-10">
              <div className="bg-white p-4 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border shadow-sm hover:shadow-md transition"><p className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 md:mb-2">{t.totalCandidates}</p><div className="text-2xl md:text-4xl font-bold text-slate-800">{talents.length}</div></div>
              <div className="bg-white p-4 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border shadow-sm hover:shadow-md transition"><p className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 md:mb-2">{t.webLeads}</p><div className="text-2xl md:text-4xl font-bold text-indigo-600">{leads.length}</div></div>
              <div className="bg-white p-4 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border shadow-sm hover:shadow-md transition"><p className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 md:mb-2">{t.totalCountries}</p><div className="text-2xl md:text-4xl font-bold text-[#1b1650]">{new Set(talents.map(t => t.country)).size}</div></div>
              <div className="bg-white p-4 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border shadow-sm hover:shadow-md transition"><p className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 md:mb-2">{t.totalJobs}</p><div className="text-2xl md:text-4xl font-bold text-[#1b1650]">{new Set(talents.map(t => t.job)).size}</div></div>
            </div>

            {activeTab === 'candidates' && (
              <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
                <div className="bg-white p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] border shadow-sm h-fit">
                  <div className="flex justify-between items-center mb-6 md:mb-8 border-b pb-3 md:pb-4"><h4 className="font-bold uppercase text-[10px] md:text-xs text-[#1b1650] tracking-widest">{editTalent ? `${t.editCandidate} ${editTalent.name}` : t.newCandidate}</h4><button onClick={resetForm} className="text-[8px] md:text-[10px] text-gray-400 hover:text-red-600 transition hover:rotate-12"><i className="fa-solid fa-rotate-left"></i></button></div>
                  <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
                    <div><label className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase ml-1">{t.fullName}</label><input ref={nameRef} type="text" className="w-full p-3 md:p-4 bg-gray-50 border rounded-lg md:rounded-xl outline-none focus:bg-white focus:border-[#1b1650] transition" required /></div>
                    <div><label className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase ml-1">{t.dob}</label><input ref={dobRef} type="date" onChange={handleDobChange} className="w-full p-3 md:p-4 bg-gray-50 border rounded-lg md:rounded-xl outline-none focus:bg-white focus:border-[#1b1650] transition" required /></div>
                    {calculatedAge !== null && (<div className="bg-blue-50 p-2 md:p-3 rounded-lg"><span className="text-[10px] md:text-xs font-bold text-blue-600">Age: {calculatedAge} years</span></div>)}
                    <div className="grid grid-cols-2 gap-3 md:gap-4"><div><label className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase ml-1">{t.gender}</label><select ref={genderRef} className="w-full p-3 md:p-4 bg-gray-50 border rounded-lg md:rounded-xl outline-none focus:bg-white focus:border-[#1b1650] transition"><option>Male</option><option>Female</option></select></div><div><label className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase ml-1">{t.maritalStatus}</label><select ref={maritalStatusRef} className="w-full p-3 md:p-4 bg-gray-50 border rounded-lg md:rounded-xl outline-none focus:bg-white focus:border-[#1b1650] transition">{maritalStatusOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}</select></div></div>
                    <div><label className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase ml-1">{t.jobDesignation}</label><select ref={jobRef} className="w-full p-3 md:p-4 bg-gray-50 border rounded-lg md:rounded-xl outline-none focus:bg-white focus:border-[#1b1650] transition">{jobOptions.map(job => <option key={job} value={job}>{job}</option>)}</select></div>
                    <div><label className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase ml-1">{t.country}</label><select ref={countryRef} className="w-full p-3 md:p-4 bg-gray-50 border rounded-lg md:rounded-xl outline-none focus:bg-white focus:border-[#1b1650] transition">{countryOptions.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
                    <div><label className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase ml-1">{t.religion}</label><select ref={religionRef} className="w-full p-3 md:p-4 bg-gray-50 border rounded-lg md:rounded-xl outline-none focus:bg-white focus:border-[#1b1650] transition"><option value="Muslim">Muslim</option><option value="Christian">Christian</option><option value="Hindu">Hindu</option><option value="Buddhist">Buddhist</option></select></div>
                    <div><label className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase ml-1">{t.salaryQAR}</label><input ref={salaryRef} type="number" defaultValue="0" step="100" className="w-full p-3 md:p-4 bg-gray-50 border rounded-lg md:rounded-xl outline-none focus:bg-white focus:border-[#1b1650] transition" required /></div>
                    <div><label className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase ml-1">{t.experience}</label><select ref={experienceRef} className="w-full p-3 md:p-4 bg-gray-50 border rounded-lg md:rounded-xl outline-none focus:bg-white focus:border-[#1b1650] transition">{experienceOptions.map(exp => <option key={exp} value={exp}>{exp}</option>)}</select></div>
                    <div><label className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase ml-1">{t.workerType}</label><select ref={workerTypeRef} className="w-full p-3 md:p-4 bg-gray-50 border rounded-lg md:rounded-xl outline-none focus:bg-white focus:border-[#1b1650] transition">{workerTypeOptions.map(opt => <option key={opt} value={opt}>{opt === 'Recruitment Workers' ? t.recruitmentWorkers : t.returnedHousemaidsType}</option>)}</select></div>
                    <div><label className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase ml-1 block mb-1 md:mb-2">{t.photo}</label><input ref={picRef} type="file" accept="image/*" className="text-[10px] md:text-xs" /></div>
                    <div><label className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase ml-1 block mb-1 md:mb-2">{t.cvUpload}</label><input ref={cvRef} type="file" accept=".pdf,image/*" className="text-[10px] md:text-xs" /></div>
                    <button type="submit" disabled={isSubmitting} className="w-full py-3 md:py-4 bg-[#1b1650] text-white rounded-lg md:rounded-xl font-bold uppercase text-[8px] md:text-[10px] tracking-widest shadow-lg hover:bg-[#2d2675] transition-all duration-300 hover:scale-105 disabled:opacity-50">{isSubmitting ? <i className="fa-solid fa-spinner fa-spin mr-2"></i> : null}{t.saveRecord}</button>
                  </form>
                </div>
                <div className="lg:col-span-2 bg-white rounded-[2rem] md:rounded-[3rem] border shadow-sm overflow-x-auto">
                  <div className="p-4 md:p-6 border-b"><div className="relative max-w-md"><i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i><input type="text" value={adminSearchQuery} onChange={(e) => setAdminSearchQuery(e.target.value)} placeholder={t.adminSearch} className="w-full p-3 pl-12 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-[#1b1650] text-sm" /></div></div>
                  <div className="overflow-x-auto"><table className="w-full text-left min-w-[800px]"><thead className="bg-gray-50 text-[8px] md:text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b"><tr><th className="p-4 md:p-6">{t.candidateDetails}</th><th className="p-4 md:p-6">{t.position}</th><th className="p-4 md:p-6">{t.salary}</th><th className="p-4 md:p-6">{t.workerTypeColumn}</th><th className="p-4 md:p-6 text-right">{t.actions}</th></tr></thead><tbody className="divide-y divide-gray-100">{adminFilteredTalents.map((talent) => (<tr key={talent.id} className="hover:bg-gray-50 transition-all duration-200"><td className="p-4 md:p-6"><div className="flex items-center space-x-2 md:space-x-3"><img src={talent.pic} className="w-8 h-8 md:w-10 md:h-10 rounded-lg object-cover" onError={(e) => (e.currentTarget.src = 'https://placehold.co/50x50')} alt={talent.name} /><div><div className="font-bold text-slate-800 text-xs md:text-sm">{escapeHtml(talent.name)}</div><div className="text-[8px] md:text-[9px] text-gray-400 uppercase">{escapeHtml(talent.country)}</div></div></div></td><td className="p-4 md:p-6"><div className="text-[10px] md:text-xs font-bold text-gray-600">{escapeHtml(talent.job)}</div></td><td className="p-4 md:p-6"><div className="text-[10px] md:text-xs font-bold text-gray-600">{talent.salary || 0} QAR</div></td><td className="p-4 md:p-6"><div className="text-[10px] md:text-xs font-bold text-gray-600">{talent.workerType === 'Returned Housemaids' ? '🔄 Returned Housemaid' : '📋 Recruitment Worker'}</div></td><td className="p-4 md:p-6 text-right"><button onClick={() => editHandler(talent)} className="text-blue-500 p-1 md:p-2 hover:bg-blue-50 rounded-lg transition-all duration-200 hover:scale-110"><i className="fa-solid fa-pen text-xs md:text-sm"></i></button><button onClick={() => confirmDelete(talent.id)} className="text-red-500 p-1 md:p-2 hover:bg-red-50 rounded-lg transition-all duration-200 hover:scale-110"><i className="fa-solid fa-trash text-xs md:text-sm"></i></button></td></tr>))}</tbody></table></div>
                </div>
              </div>
            )}

            {activeTab === 'download' && (
              <div className="bg-white rounded-[2rem] md:rounded-[3rem] border shadow-sm p-6 md:p-10">
                <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-6">{t.filterAndDownload}</h3>
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div>
                    <label className="block text-[10px] md:text-xs font-bold text-gray-500 uppercase mb-2">{t.selectCountry}</label>
                    <select value={downloadCountry} onChange={(e) => setDownloadCountry(e.target.value)} className="w-full p-4 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-[#1b1650]">
                      <option value="">All Countries</option>
                      {countryOptions.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] md:text-xs font-bold text-gray-500 uppercase mb-2">{t.selectJob}</label>
                    <select value={downloadJob} onChange={(e) => setDownloadJob(e.target.value)} className="w-full p-4 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-[#1b1650]">
                      <option value="">All Jobs</option>
                      {jobOptions.map(j => <option key={j} value={j}>{j}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] md:text-xs font-bold text-gray-500 uppercase mb-2">{t.selectWorkerType}</label>
                    <select value={downloadWorkerType} onChange={(e) => setDownloadWorkerType(e.target.value)} className="w-full p-4 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-[#1b1650]">
                      <option value="">{t.allWorkerTypes}</option>
                      {workerTypeOptions.map(w => <option key={w} value={w}>{w === 'Recruitment Workers' ? t.recruitmentWorkers : t.returnedHousemaidsType}</option>)}
                    </select>
                  </div>
                </div>
                <div className="flex gap-4 mb-8">
                  <button onClick={handleApplyFilter} className="bg-[#1b1650] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#2d2675] transition-all hover:scale-105"><i className="fa-solid fa-filter mr-2"></i> {t.filterResults}</button>
                  {showFilterResults && filteredDownloadResults.length > 0 && (
                    <button onClick={handleDownloadZIP} disabled={isDownloading} className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-green-700 transition-all hover:scale-105 disabled:opacity-50"><i className={`fa-solid ${isDownloading ? 'fa-spinner fa-spin' : 'fa-download'} mr-2`}></i> {isDownloading ? t.downloading : t.downloadSelected} ({filteredDownloadResults.length})</button>
                  )}
                </div>
                {showFilterResults && (
                  <div className="border-t pt-6">
                    <h4 className="font-bold text-slate-700 mb-4">Results ({filteredDownloadResults.length} candidates):</h4>
                    <div className="max-h-96 overflow-y-auto space-y-2">
                      {filteredDownloadResults.map(candidate => (
                        <div key={candidate.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                          <div><span className="font-bold text-sm">{candidate.name}</span><span className="text-xs text-gray-500 ml-3">{candidate.country} - {candidate.job} - {candidate.workerType === 'Returned Housemaids' ? '🔄 Returned' : '📋 Recruitment'}</span></div>
                          <a href={candidate.cv} target="_blank" className="text-[#1b1650] text-sm hover:underline"><i className="fa-regular fa-file-pdf"></i> CV</a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'leads' && (
              <div className="bg-white rounded-[2rem] md:rounded-[3rem] border shadow-sm overflow-x-auto">
                <div className="p-4 md:p-8 border-b flex justify-between items-center flex-wrap gap-2"><h4 className="font-bold text-[10px] md:text-xs uppercase tracking-widest text-indigo-600">{t.realtimeLogs}</h4><button onClick={clearLeads} className="text-[8px] md:text-[10px] font-bold text-red-500 uppercase hover:underline">{t.clearLogs}</button></div>
                <table className="w-full text-left min-w-[400px]"><thead className="bg-gray-50 text-[8px] md:text-[10px] font-bold text-gray-400 uppercase tracking-widest"><tr><th className="p-4 md:p-8">{t.trafficSource}</th><th className="p-4 md:p-8">{t.actionTaken}</th><th className="p-4 md:p-8 text-right">{t.timeLocal}</th></tr></thead><tbody className="divide-y divide-gray-100">{leads.map((lead) => (<tr key={lead.id}><td className="p-4 md:p-8 text-[10px] md:text-xs font-bold">{lead.source}</td><td className="p-4 md:p-8 text-[10px] md:text-xs text-indigo-600 font-bold">{lead.action}</td><td className="p-4 md:p-8 text-right text-[8px] md:text-[10px] text-gray-400">{lead.time}</td></tr>))}</tbody></table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
