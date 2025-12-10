import { Bot } from "lucide-react";
import AiModal from "../../components/AiModal";
import { useState } from "react";
import useAiPrompt from "../../hooks/useAiprompt";

const StudentThreeForm = () => {
  const [notes, setNotes] = useState("");
  const [timeline, setTimeline] = useState("");
  const [actions, setActions] = useState("");
  const [responsibility, setResponsibility] = useState("");

  const {
    modalVisible,
    setModalVisible,
    aiPreview,
    setAiPreview,
    copyToClipboardAndOpen,
  } = useAiPrompt();

  const handleGeneratePrompt = () => {
    const phrase21 =
      (document.getElementById("ind31_phrase") as HTMLTextAreaElement)?.value ||
      "";
    const ev21 =
      (document.getElementById("ind31_evidence") as HTMLTextAreaElement)
        ?.value || "";
    const im21 =
      (document.getElementById("ind31_impact") as HTMLTextAreaElement)?.value ||
      "";

    const phrase22 =
      (document.getElementById("ind32_phrase") as HTMLTextAreaElement)?.value ||
      "";
    const ev22 =
      (document.getElementById("ind32_evidence") as HTMLTextAreaElement)
        ?.value || "";
    const im22 =
      (document.getElementById("ind32_impact") as HTMLTextAreaElement)?.value ||
      "";
    const phrase23 =
      (document.getElementById("ind33_phrase") as HTMLTextAreaElement)?.value ||
      "";
    const ev23 =
      (document.getElementById("ind33_evidence") as HTMLTextAreaElement)
        ?.value || "";
    const im23 =
      (document.getElementById("ind33_impact") as HTMLTextAreaElement)?.value ||
      "";

    const overall =
      (document.querySelector('[name="overall1"]') as HTMLSelectElement)
        ?.value || "";

    const prompt = `
أنت خبير استراتيجي في التعليم صغ لي جملة أو جمل تقييمية شاملة (ليست طويلة) لما تم رصده في المؤشرات السابقة وتكون ملائمة لمستوى المعيار (${overall})
بحيث تكون تركيبتها هكذا: (فعل + نسبة الانتشار + جودة الممارسة + التحصيل الدراسي + الأدلة + الأثر)
مع الالتزام بما ورد في نصوصي المرفقة التالية من أدلة وأحكام.
ثم اعطني وفقا لعبارتك التقيمية بشكل منفصل الآتي:
الإجراءات المتخذة/المقترحة
مسؤولية التنفيذ
فترة التنفيذ
--- المؤشرات ---
1.3.1: ${phrase21}
الأدلة: ${ev21}
الأثر: ${im21}

1.3.2: ${phrase22}
الأدلة: ${ev22}
الأثر: ${im22}

1.3.3: ${phrase23}
الأدلة: ${ev23}
الأثر: ${im23}

1.3.4: ${phrase23}
الأدلة: ${ev23}
الأثر: ${im23}

1.3.5: ${phrase23}
الأدلة: ${ev23}
الأثر: ${im23}

1.3.6: ${phrase23}
الأدلة: ${ev23}
الأثر: ${im23}
    `;

    setAiPreview(prompt.trim());
    setModalVisible(true);
  };

  return (
    <section className="w-full bg-transparent">
      <div className="min-h-screen flex justify-center items-start p-6 bg-transparent">
        <div
          className="w-full max-w-6xl rounded-2xl shadow-lg p-6"
          style={{ backgroundColor: "var(--color-sections)" }}
        >
          <div
            className="mb-6 text-center text-white rounded-2xl p-4"
            style={{ backgroundColor: "var(--color-header)" }}
          >
            <h3 className="text-[12px] sm:text-[14px] md:text-[16px] lg:text-2xl font-bold">
              حكم المعيار الثالث{" "}
            </h3>
          </div>

          <div className="mb-6 flex flex-col items-end gap-2">
            <h3 className="text-lg mb-2">اختر حكم المعيار العام</h3>
            <div className="w-full max-w-sm flex flex-col gap-2 items-end">
              <select
                name="overall1"
                dir="rtl"
                className="w-full p-2 border border-[#8B4513] rounded-md"
              >
                <option value="">اختر حكم المعيار العام...</option>
                <option value="متميز">متميز</option>
                <option value="جيد">جيد</option>
                <option value="ملائم">ملائم</option>
                <option value="غير ملائم">غير ملائم</option>
                <option value="يحتاج لتدخل سريع">يحتاج لتدخل سريع</option>
              </select>
            </div>
          </div>

          <div className="max-w-3xl mb-6 flex flex-col items-end gap-2 ml-auto">
            <label className="block font-semibold mb-2 text-right text-[12px] sm:text-[14px] md:text-[16px] lg:text-2xl">
              العبارة التقييمية للمعيار الأول
            </label>
            <div className="flex justify-between items-center w-full mb-2">
              <p className="text-gray-700 sm:text-[10px] md:text-[14px] lg:text-[16px] font-bold text-right flex-1">
                تصاغ جملة أو جمل تقييمية شاملة لما تم رصده في المؤشرات السابقة
                وتكون ملائمة لمستوى المعيار ( فعل + نسبة الانتشار + جودة
                الممارسة + التحصيل الدراسي + الأدلة + الأثر ).
              </p>
              <button
                type="button"
                className="ml-3 cursor-pointer bg-blue-500 hover:bg-blue-600 items-center flex flex-col text-white font-semibold px-3 py-1 rounded-md"
                onClick={handleGeneratePrompt}
              >
                <Bot />
                استعن بالذكاء الاصطناعي
              </button>
            </div>
            <textarea
              name="notes1"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="حكم المعيار الثانى...اكتب هنا ...أو الصق ما ساعدك به الذكاء الإصطناعي"
              className="w-full p-3 border border-[#8B4513] rounded-md resize-none text-right"
              rows={4}
            />

            <div className="max-w-5xl mt-6 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex flex-col items-center px-2 py-1">
                <label className="block font-semibold mb-1 text-right">
                  الإجراءات المتخذة/المقترحة
                </label>
                <textarea
                  name="notes1a"
                  value={actions}
                  onChange={(e) => setActions(e.target.value)}
                  className="w-full p-2 border border-[#8B4513] rounded-md resize-none text-right"
                  rows={4}
                  placeholder="الصق الإجراءات هنا"
                />
              </div>

              <div className="flex flex-col items-center px-2 py-1">
                <label className="block font-semibold mb-1 text-right">
                  مسؤولية التنفيذ
                </label>
                <textarea
                  name="notes1b"
                  value={responsibility}
                  onChange={(e) => setResponsibility(e.target.value)}
                  className="w-full p-2 border border-[#8B4513] rounded-md resize-none text-right"
                  rows={4}
                  placeholder="الصق مسؤوليات التنفيذ هنا"
                />
              </div>

              <div className="flex flex-col items-center px-2 py-1">
                <label className="block font-semibold mb-1 text-right">
                  فترة التنفيذ
                </label>
                <textarea
                  name="notes1c"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full p-2 border border-[#8B4513] rounded-md resize-none text-right"
                  rows={4}
                  placeholder="الصق فترات التنفيذ هنا"
                />
              </div>
            </div>
          </div>

          <AiModal
            visible={modalVisible}
            content={aiPreview}
            onChange={setAiPreview}
            onClose={() => setModalVisible(false)}
            onCopyAndOpen={() => copyToClipboardAndOpen(aiPreview)}
          />
        </div>
      </div>
    </section>
  );
};

export default StudentThreeForm;
