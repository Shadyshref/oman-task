"use client";

import { useState } from "react";
import { Check, NotebookPen, Pin, Sun } from "lucide-react";

interface Option {
  label: string;
  value: string;
}

const studentOptions: Option[] = [
  {
    value: "أظهر جميع الطلبة أو الغالبية العظمى",
    label: "أظهر جميع الطلبة أو الغالبية العظمى",
  },
  { value: "أظهر معظم الطلبة", label: "أظهر معظم الطلبة" },
  { value: "أظهر أغلب الطلبة", label: "أظهر أغلب الطلبة" },
  { value: "أظهرعدد قليل من الطلبة", label: "أظهرعدد قليل من الطلبة" },
  { value: "أظهرعدد محدود جدا", label: "أظهرعدد محدود جدا" },
];

const practiceQualityOptions: Option[] = [
  {
    value: "مستوى متميز في مهارات تطبيق التعلم في الحياة اليومية",
    label: "مستوى متميز في مهارات تطبيق التعلم في الحياة اليومية",
  },
  {
    value: "مستوى جيد في مهارات تطبيق التعلم في الحياة اليومية",
    label: "مستوى جيد في مهارات تطبيق التعلم في الحياة اليومية",
  },
  {
    value: "مستوى ملائم في مهارات تطبيق التعلم في الحياة اليومية",
    label: "مستوى ملائم في مهارات تطبيق التعلم في الحياة اليومية",
  },
  {
    value: "مستوى غير ملائم في مهارات تطبيق التعلم في الحياة اليومية",
    label: "مستوى غير ملائم في مهارات تطبيق التعلم في الحياة اليومية",
  },
  {
    value: "مستوى منعدم أو محدود جدا في تطبيق التعلم في الحياة اليومية",
    label: "مستوى منعدم أو محدود جدا في تطبيق التعلم في الحياة اليومية",
  },
];

const options = [
  {
    label: "مقابلات الطلبة لمعرفة مدى تمكنهم من المهارة",
    value: "مقابلات الطلبة  لمعرفة مدى تمكنهم من المهارة",
  },
  {
    label: "أدلة من الأعمال المنجزة من الطلبة ( … )",
    value: "أدلة من الأعمال المنجزة من الطلبة ( … )",
  },
  { label: "مقابلات المعلمين ( … )", value: "مقابلات المعلمين( … )" },
  { label: "الملاحظة الصفية ( … )", value: "الملاحظة الصفية( … )" },
];
const options2 = [
  {
    value: "كان لذلك أثرا إيجابيا في مهارات تعلم الطلبة ( … )",
    label: "كان لذلك أثرا إيجابيا في مهارات تعلم الطلبة ( … )",
  },
  {
    value: "كان لذلك أثرا سلبيا في مهارات تعلم الطلبة ( … )",
    label: "كان لذلك أثرا سلبيا في مهارات تعلم الطلبة ( … )",
  },
];

const LineText = "الأدلة (المرصودة من تحليلك للبيانات وغيرها) :";

const ApplyingLearningInLife: React.FC = () => {
  const [selectedStudentOption, setSelectedStudentOption] = useState("");
  const [selectedQualityOption, setSelectedQualityOption] = useState("");

  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [selectedValuesKey, setSelectedValuesKey] = useState<string[]>([]);
  const handleCheckboxChange = (value: string) => {
    setSelectedValues((prev) =>
      prev.includes(value) ? prev : [...prev, value]
    );
  };
  const handleCheckboxChange2 = (value: string) => {
    setSelectedValuesKey((prev) =>
      prev.includes(value) ? prev : [...prev, value]
    );
  };

  return (
    <section className="w-full bg-transparent">
      <div className="min-h-screen flex justify-center items-start p-6 bg-transparent">
        <div
          className="w-full max-w-6xl rounded-2xl shadow-lg p-6"
          style={{ backgroundColor: "var(--color-sections)" }}
        >
          <div
            className="text-center overflow-hidden rounded-2xl mb-6"
            style={{ backgroundColor: "var(--color-card)" }}
          >
            <h2
              className="text-[12px] sm:text-[14px] md:text-[16px] lg:text-2xl rounded-2xl p-2 font-bold text-white"
              style={{ backgroundColor: "var(--color-header)" }}
            >
              المؤشر 4.3.1:( تطبيق التعلم في الحياة اليومية ){" "}
            </h2>
          </div>

          <div className="mb-6 flex flex-col items-end gap-2">
            <label className="font-semibold text-gray-700">التقييم</label>
            <select
              name="evaluation"
              id="evaluation"
              dir="rtl"
              className="p-2 border border-gray-800 rounded-md w-full max-w-lg"
            >
              <option value="">اختر...</option>
              <option value="مؤشر إجادة">مؤشر إجادة</option>
              <option value="مؤشر يحتاج إلى تحسين">مؤشر يحتاج إلى تحسين</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
              className="flex flex-col items-end p-4 rounded-lg shadow-md"
              style={{ backgroundColor: "var(--color-header)" }}
            >
              <label className="text-white flex gap-2 text-center mb-2 font-semibold">
                <Check className="text-white bg-green-500" /> انتشار الممارسة
                (تختلف النسب من مؤشر لأخر)
              </label>
              <div className="flex flex-col items-end gap-2">
                {studentOptions.map((option, idx) => (
                  <label
                    key={idx}
                    className="flex flex-row-reverse items-center gap-2 text-white text-right"
                  >
                    <input
                      type="radio"
                      name="student"
                      value={option.value}
                      checked={selectedStudentOption === option.value}
                      onChange={() => setSelectedStudentOption(option.value)}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div
              className="flex flex-col items-end p-4 rounded-lg shadow-md"
              style={{ backgroundColor: "var(--color-header)" }}
            >
              <label className="text-white flex gap-2 text-center mb-2 font-semibold">
                <Check className="text-white bg-green-500" /> جودة الممارسة
              </label>
              <div className="flex flex-col items-end gap-2">
                {practiceQualityOptions.map((option, idx) => (
                  <label
                    key={idx}
                    className="flex flex-row-reverse items-center gap-2 text-white text-right"
                  >
                    <input
                      type="radio"
                      name="quality"
                      value={option.value}
                      checked={selectedQualityOption === option.value}
                      onChange={() => setSelectedQualityOption(option.value)}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 text-right">
            <h3 className="font-bold mb-2 text-[12px] sm:text-[14px] md:text-[16px] lg:text-2xl flex items-center gap-2 justify-end">
              العبارة التقيمية المناسبة (قابلة للتعديل)
              <NotebookPen className="text-blue-500" />
            </h3>
            <textarea
              dir="rtl"
              className="block p-2 w-full bg-white max-w-full border h-[50px] text-[10px] sm:text-[12px] md:text-[14px] lg:text-[16px] border-gray-300 rounded-md text-right resize-none"
              id="ind34_phrase"
              value={[
                selectedStudentOption
                  ? studentOptions.find(
                      (opt) => opt.value === selectedStudentOption
                    )?.label
                  : null,
                selectedQualityOption
                  ? practiceQualityOptions.find(
                      (opt) => opt.value === selectedQualityOption
                    )?.label
                  : null,
              ]
                .filter(Boolean)
                .join(" - ")}
              readOnly
              placeholder="عبارة التقييم ستملأ وفقاَ لإختيارك من اعلى"
            />
          </div>

          <div className="mt-8 pt-5 text-right">
            <h3
              dir="rtl"
              className="text-right flex gap-2 font-bold text-[12px] sm:text-[14px] md:text-[16px] lg:text-2xl"
            >
              <Pin className="text-red-500" />
              مفاتيح أدلتك (مفاتيح للاسترشاد فقط - يمكنك وضع المزيد من الأدلة
              وفقا لما ترصده) ::
            </h3>
          </div>

          <div
            className="w-full max-w-4xl mx-auto p-6 mt-3 rounded-lg shadow-md"
            style={{ backgroundColor: "var(--color-header)" }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
              {options.map((opt, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-3 p-3 rounded-lg bg-[rgba(255,255,255,0.1)]"
                >
                  <span
                    dir="rtl"
                    className="text-white text-right leading-relaxed flex-1 break-words max-w-full"
                  >
                    {opt.label}
                  </span>

                  <input
                    type="checkbox"
                    onChange={() => handleCheckboxChange(opt.value)}
                    className="cursor-pointer shrink-0"
                  />
                </div>
              ))}
            </div>
            <div className="w-full mt-4 text-right">
              <label className="text-white font-semibold mb-2 block">
                <h4 dir="rtl">{LineText}</h4>
              </label>

              <textarea
                dir="rtl"
                id="ind34_evidence"
                className="bg-white text-gray-700 p-2 rounded-md text-right mt-1 min-h-[40px] w-full resize-none"
                value={selectedValues.join(" - ")}
                readOnly
                placeholder="صف الأدلة"
              />
            </div>
          </div>

          <div className="mt-8 pt-5 text-right">
            <h3
              dir="rtl"
              className="text-right flex gap-2 font-bold text-[12px] sm:text-[14px] md:text-[16px] lg:text-2xl"
            >
              <Sun className="text-yellow-400" />
              مفاتيح الأثر (مفاتيح للاسترشاد فقط -يمكنك وضع المزيد من الآثار
              وفقا لما ترصده) :
            </h3>
          </div>

          <div
            className="w-full max-w-4xl mx-auto p-6 mt-3 rounded-lg shadow-md flex flex-col items-end gap-4"
            style={{ backgroundColor: "var(--color-header)" }}
          >
            {options2.map((opt, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span dir="rtl" className="text-white">
                  {opt.label}
                </span>
                <input
                  type="checkbox"
                  onChange={() => handleCheckboxChange2(opt.value)}
                  className="cursor-pointer"
                />
              </div>
            ))}

            <div className="w-full mt-4 text-right">
              <label className="text-white font-semibold mb-2 block">
                <h4 dir="rtl">الأثر</h4>
              </label>
              <textarea
                dir="rtl"
                id="ind34_impact"
                className="bg-white text-gray-700 p-2 rounded-md text-right mt-1 min-h-[40px] w-full resize-none"
                value={selectedValuesKey.join(" - ")}
                readOnly
                placeholder="اكتب الأثر هنا"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApplyingLearningInLife;
