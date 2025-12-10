"use client";

import { useState } from "react";
import { Check, NotebookPen, Pin, Sun } from "lucide-react";

interface Option {
  label: string;
  value: string;
}

const studentOptions: Option[] = [
  {
    label:
      "حققت أدوات التقويم لجميع الطلبة أو الجميع تقريبا (أعلى من 90% من الطلبة)",
    value: "90+",
  },
  {
    label: "حققت أدوات التقويم لمعظم الطلبة (من 76% إلى 90%)",
    value: "76-90",
  },
  {
    label: "حققت أدوات التقويم لأغلب الطلبة (من 50% إلى 75%)",
    value: "50-75",
  },
  {
    label: "حققت أدوات التقويم لعدد قليل من الطلبة (من 30% إلى 49%)",
    value: "30-49",
  },
  {
    label: "حققت أدوات التقويم لعدد محدود من الطلبة (من 0 إلى 29%)",
    value: "0-29",
  },
];

const practiceQualityOptions: Option[] = [
  {
    label: "مستوى متميز من العدالة في التحصيل الدراسي",
    value: "excellent-fairness",
  },
  {
    label: "مستوى جيد من العدالة في التحصيل الدراسي",
    value: "good-fairness",
  },
  {
    label: "مستوى ملائم من العدالة في التحصيل الدراسي",
    value: "adequate-fairness",
  },
  {
    label: "مستوى غير ملائم من العدالة في التحصيل الدراسي",
    value: "inadequate-fairness",
  },
  {
    label: "مستوى منعدم أو محدود جدا من العدالة في التحصيل الدراسي",
    value: "poor-fairness",
  },
];
const options = [
  {
    label: "مقارنة درجات أدوات التقويم المستمر بالامتحان النهائي ( … )",
    value: "compare_continuous_final",
  },
  {
    label:
      "حرص المعلمين على تصميم أدوات التقويم المستمر وفق ضوابط وثيقة الإمتحانات  ( … )",
    value: "teachers_design_tools",
  },
  {
    label:
      "حرص المعلمين على اعتماد الإختبارات القصيرة من المشرف التربوي قبل تطبيقها.",
    value: "short_tests_approval",
  },
  {
    label: "تحليل نتائج الطلبة ذوي الاحتياجات الخاصة",
    value: "special_needs_analysis",
  },
  {
    label: "ملاحظات المعلمين حول تكافؤ فرص الطلبة أثناء التقويم ( … )",
    value: "teachers_notes_fairness",
  },
  {
    label: "رصد أي تحيز أو فروق غير مبررة في التعامل مع الطلبة ( … )",
    value: "detect_bias",
  },
];

const options2 = [
  {
    label: "وكان لهذا أثره في رفع مستوى التحصيل الدراسي للطلبة",
    value: "وكان لهذا أثره في رفع مستوى التحصيل الدراسي للطلبة",
  },
  {
    label: "وكان لهذا أثره في تدني مستوى التحصيل الدراسي للطلبة",
    value: "وكان لهذا أثره في تدني مستوى التحصيل الدراسي للطلبة",
  },
];

const LineText = "الأدلة (المرصودة من تحليلك للبيانات وغيرها) :";


const FairnesAchievment = () => {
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
              المؤشر 3.1.1:( عدالة التحصيل الدراسي ){" "}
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
              id="ind13_phrase"
              className="block p-2 w-full bg-white max-w-full border h-[50px] text-[10px] sm:text-[12px] md:text-[14px] lg:text-[16px] border-gray-300 rounded-md text-right resize-none"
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
                id="ind13_evidence"
                className="bg-white text-gray-700 p-2 rounded-md text-right mt-1 min-h-[40px] w-full resize-none"
                value={selectedValues
                  .map((val) => options.find((opt) => opt.value === val)?.label)
                  .filter(Boolean)
                  .join(" - ")}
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
                <span className="text-white">{opt.label}</span>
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
                id="ind13_impact"
                className="bg-white text-gray-700 p-2 rounded-md text-right mt-1 min-h-[40px] w-full resize-none"
                value={selectedValuesKey.join(" - ")}
                readOnly
                placeholder="مع ذكر عينات من الصفوف ذات التحصيل الدراسي المرتفع أو الصفوف ذات التحصيل الدراسي المنخفض مع ذكر المواد الأكثر تدني"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FairnesAchievment;
