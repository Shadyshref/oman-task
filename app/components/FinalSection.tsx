import { Bot, EyeIcon, FilesIcon } from "lucide-react";
import { useRef } from "react";

const FinalSection = () => {
 const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handlePreview = () => {
    alert("معاينة التقرير ستظهر هنا!");
  };

  const handleGeneralReport = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click(); 
    } else {
      alert("حدث خطأ في تفعيل اختيار الملف.");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]; 
    if (file) {
      alert(`تم اختيار الملف: ${file.name}`);    }
  };

  const handleClearFields = () => {
  };


  return (
    <div className="w-full m-auto max-w-5xl rounded-2xl shadow-lg p-6">
      <div className="mt-6 items-end flex flex-col">
        <h2 className="text-[17px]">
          (لابد أن تكون الحقول السابقة بها نصوص ليعمل هذا الإجراء)
        </h2>
        <button
          type="button"
          className="ml-3 cursor-pointer mt-2 bg-blue-500 hover:bg-blue-600 items-center flex flex-col text-white font-semibold px-3 py-1 rounded-md"
        >
          <Bot />
          استعن بالذكاء الاصطناعي
        </button>
        <textarea
          className="block p-2 w-full mt-4 bg-white max-w-full border h-[80px] text-[10px] sm:text-[12px] md:text-[14px] lg:text-[16px] border-gray-300 rounded-md text-right resize-none"
          name="Recommendations"
          id=""
          placeholder="إلصق التوصيات هنا"
        ></textarea>
      </div>
      <div
        className="text-center mt-6 p-6 rounded-2xl h-[80px] max-w-4xl m-auto font-bold 
                text-[12px] sm:text-[14px] md:text-[16px] lg:text-2xl"
        style={{ backgroundColor: "var(--color-header)", color: "white" }}
      >
        <h3>إعتماد الفريق</h3>
      </div>
      <div className="max-w-6xl mx-auto p-4 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col">
            <label className="mb-2 text-lg font-semibold text-center">
               الفريق
            </label>
            <select
              name="team"
              className="border border-gray-300 rounded-md p-2 text-center text-right"
              dir="rtl"
            >
              <option value="">اختر الفريق</option>
              <option value="الفريق الأول">الفريق الأول</option>
              <option value="الفريق الثاني">الفريق الثاني</option>
              <option value="الفريق الثالث">الفريق الثالث</option>
              <option value="الفريق الرابع">الفريق الرابع</option>
              <option value="الفريق الخامس">الفريق الخامس</option>
              <option value="الفريق السادس">الفريق السادس</option>
              <option value="الفريق السابع">الفريق السابع</option>
              <option value="الفريق الثامن">الفريق الثامن</option>
              <option value="الفريق التاسع">الفريق التاسع</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label className="mb-2 text-lg font-semibold text-center">
               عضو الفريق / المشرف
            </label>
            <select
              name="supervisor"
              className="border border-gray-300 rounded-md p-2 text-center text-right"
              dir="rtl"
            >
              <option value="">اختر العضو</option>
              <option value="فريق (1)">فريق (1)</option>
              <option value="أ. ماجد الجنيبي">أ. ماجد الجنيبي</option>
              <option value="أسماء أبو دوح">أسماء أبو دوح</option>
              <option value="وفاء صلاح">وفاء صلاح</option>
              <option value="سليمان الإسماعيلي">سليمان الإسماعيلي</option>
              <option value="مي جمال">مي جمال</option>
              <option value="أكرم محمد">أكرم محمد</option>
              <option value="ياسر فتحي">ياسر فتحي</option>
              <option value="_______">_______</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label className="mb-2 text-lg font-semibold text-center">
              رئيس الفريق
            </label>
            <select
              name="boos"
              className="border border-gray-300 rounded-md p-2 text-center text-right"
              dir="rtl"
            >
              <option value="">اختر رئيس الفريق</option>
              <option value="أ. ماجد الجنيبي">أ. ماجد الجنيبي</option>
              <option value="د. أحمد البراشدي">د. أحمد البراشدي</option>
              <option value="د. أحمد الزدجالي">د. أحمد الزدجالي</option>
              <option value="أ. هيثم البلوشي">أ. هيثم البلوشي</option>
              <option value="أ. محمد الحكماني">أ. محمد الحكماني</option>
              <option value="أ. سليم الجنيبي">أ. سليم الجنيبي</option>
              <option value="أ. راشد البدري">أ. راشد البدري</option>
              <option value="أ. أحمد الكمشكي">أ. أحمد الكمشكي</option>
              <option value="أ. محمد الجنيبي">أ. محمد الجنيبي</option>
            </select>
          </div>
        </div>
      </div>
      <div
        className="text-center mt-3 p-6 rounded-2xl h-[80px] max-w-4xl m-auto font-bold 
                text-[12px] sm:text-[14px] md:text-[16px] lg:text-2xl"
        style={{ backgroundColor: "var(--color-header)", color: "white" }}
      >
        <h3>تصدير التقرير</h3>
      </div>
        <div className="max-w-3xl mx-auto items-end  text-right p-6 bg-white rounded-lg shadow-md space-y-4">
            <div dir="rtl" className="flex items-end flex-col md:flex-row gap-4 justify-start">
            <button
                onClick={handlePreview}
                className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
                <EyeIcon className="w-5 h-5" />
                معاينة التقرير
            </button>

            <button
                onClick={handleGeneralReport}
                className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
                <FilesIcon className="w-5 h-5" />
                تقرير الحكم العام
            </button>

            <button
                onClick={handleClearFields}
                className="bg-red-500 text-white px-4 py-2 rounded cursor-not-allowed opacity-70"
            >
                تفريغ الحقول
            </button>

            <input
                type="file"
                accept=".doc,.docx"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
            />
            </div>

                    <p dir="rtl" className="text-gray-600 mt-2 text-sm">ملاحظة: سيتم إنشاء ملف Word منسق يحتوي على تقرير الحكم على المجال ..فقط بضغطة زر تقرير الحكم العام :) .</p>

        </div>
        
    </div>
    
  );
};

export default FinalSection;
