#!/usr/bin/env python3
"""Build data/register_seed.json: the sample obligation register for the fictional insurer.

Every quote is located in the saved corpus (data/corpus/*.txt) with the same
normalised literal matching the server uses; the ORIGINAL span is copied out, so
what the UI shows is verbatim source text. The script aborts if any quote is not found.
"""
import json, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import server  # noqa: E402

IMPL, CODE, MOTOR = "ia_implementing_regulations", "ia_market_code_of_conduct", "ia_motor_compulsory_unified_policy"
# id, reg, quote(find), title_ar, title_en, category, owner, due, status, risk, beneficiary, evidence
ROWS = [
 ("OB-001", IMPL, "يجب ألا تتجاوز مدة تسوية مطالبات الأفراد المغطاة خمسة عشر يوماً من تاريخ استلام المطالبة مكتملة المستندات", "تسوية مطالبات الأفراد خلال 15 يوماً من اكتمال المستندات", "Settle individual claims within 15 days of complete documents", "claims", "KH", "Continuous", "gap", "High", True, "تقرير أعمار المطالبات الشهري"),
 ("OB-002", IMPL, "ويجب ألا تتجاوز مدة تسوية مطالبات الشركات خمسة وأربعين يوماً بعد استلام جميع المستندات اللازمة وتقرير مقدر الخسائر", "تسوية مطالبات الشركات خلال 45 يوماً بعد اكتمال المستندات وتقرير مقدر الخسائر", "Settle corporate claims within 45 days of documents and loss-adjuster report", "claims", "KH", "Continuous", "progress", "High", True, "سجل مطالبات الشركات"),
 ("OB-003", IMPL, "وإذا زادت مدة تسوية المطالبات عن ذلك يشعر المراقب النظامي مع ذكر مبررات التأخير", "إشعار المراقب النظامي بأي مطالبة تتجاوز المدة مع مبررات التأخير", "Notify the compliance officer of any overdue claim with reasons", "claims", "NA", "2026-12-10", "gap", "High", True, None),
 ("OB-004", IMPL, "على الشركة تكوين إدارة لتسوية المطالبات، ووضع إجراءات محددة لاستقبال مطالبات العملاء ودراستها وإنهائها", "تكوين إدارة لتسوية المطالبات بإجراءات مكتوبة لاستقبالها ودراستها وإنهائها", "Maintain a claims department with written intake-to-closure procedures", "claims", "KH", "Continuous", "compliant", "Medium", True, "دليل إجراءات المطالبات v4"),
 ("OB-005", CODE, "الإقرار للمؤمن له بتلقي المطالبة وإشعار العميل بأية معلومات ومستندات ناقصة خلال سبعة (٧) أيام من تلقي نموذج المطالبة", "الإقرار باستلام المطالبة وإبلاغ العميل بالنواقص خلال 7 أيام", "Acknowledge claims and flag missing documents within 7 days", "claims", "KH", "Continuous", "compliant", "High", True, "قالب رسالة الإقرار الآلية"),
 ("OB-006", CODE, "تبليغ المؤمن له بالتقدم الحاصل في المطالبات المستلمة، على الأقل كل خمسة عشر (١٥) يوماً", "تحديث المؤمن له بحالة مطالبته كل 15 يوماً على الأقل", "Update the policyholder on claim progress at least every 15 days", "claims", "MS", "Continuous", "progress", "High", True, None),
 ("OB-007", CODE, "تعيين خبير معاينة أو مقدر الخسائر إذا كان ذلك ضرورياً، وإشعار العميل بهذا التعيين خلال ثلاث (٣) أيام عمل", "إشعار العميل بتعيين خبير المعاينة أو مقدر الخسائر خلال 3 أيام عمل", "Notify the customer of loss-adjuster appointment within 3 working days", "claims", "KH", "Continuous", "pending", "Medium", True, "عقود مقدري الخسائر 2026"),
 ("OB-008", CODE, "إشعار العميل كتابياً بقبول أو رفض المطالبة فوراً بعد استكمال البحث", "إشعار العميل كتابياً بقبول أو رفض المطالبة مع المبلغ والمبررات", "Notify acceptance or rejection in writing with amount and reasons", "claims", "KH", "Continuous", "progress", "High", True, None),
 ("OB-009", CODE, "إجراء تحقيق مقبول في المطالبات خلال مدة زمنية لا تتجاوز عشرة (١٠) أيام للأفراد", "إنهاء التحقيق في مطالبات الأفراد خلال 10 أيام", "Complete claim investigation within 10 days for individuals", "claims", "KH", "Continuous", "gap", "Medium", True, None),
 ("OB-010", MOTOR, "تلتزم الشركة عند استلام أي مطالبة بأن تزوِّد مقدمها بما يُفيد استلامها للمطالبة، وإعلامه بأي نواقص خلال ثلاثة أيام عمل (للأفراد)", "مركبات: إشعار استلام المطالبة والنواقص خلال 3 أيام عمل للأفراد", "Motor: acknowledge claim and list gaps within 3 working days (individuals)", "claims", "KH", "Continuous", "compliant", "High", True, "تقرير منصة المطالبات - نوفمبر"),
 ("OB-011", MOTOR, "تلتزم الشركة بتسوية المطالبات بكل نزاهة وعدالة دون أي مساومة خلال مدة أقصاها خمسة عشر يوم عمل (للأفراد)", "مركبات: تسوية مطالبات الأفراد خلال 15 يوم عمل دون مساومة", "Motor: settle individual claims within 15 working days, no haggling", "claims", "KH", "Continuous", "gap", "High", True, None),
 ("OB-012", MOTOR, "تلتزم الشركة بإبلاغ مقدم المطالبة بقرار قبول أو رفض المطالبة خلال مدة لا تتجاوز خمسة أيام عمل من تاريخ استلام المطالبة مكتملة المستندات", "مركبات: إبلاغ قرار القبول أو الرفض خلال 5 أيام عمل", "Motor: communicate accept/reject decision within 5 working days", "claims", "KH", "Continuous", "progress", "High", True, None),
 ("OB-013", MOTOR, "تزويد مقدم المطالبة بأسباب الرفض الكلي أو الجزئي", "مركبات: تزويد مقدم المطالبة بأسباب الرفض الكلي أو الجزئي", "Motor: give written reasons for full or partial rejection", "claims", "KH", "Continuous", "compliant", "High", True, "قالب خطاب الرفض المعتمد"),
 ("OB-014", IMPL, "يجب على الشركة وأصحاب المهن الحرة الرد على شكاوى العملاء في مدة أقصاها خمسة عشر يوماً", "الرد على شكاوى العملاء خلال 15 يوماً كحد أقصى", "Respond to customer complaints within 15 days", "complaints", "MS", "Continuous", "compliant", "High", True, "لوحة الشكاوى - نوفمبر"),
 ("OB-015", IMPL, "وتعد الشركة تقارير نصف سنوية بالشكاوى المتوقع إحالتها للقضاء، وترفع إلى لجنة المراجعة", "رفع تقرير نصف سنوي بالشكاوى المتوقع إحالتها للقضاء إلى لجنة المراجعة", "Semi-annual report to the audit committee on complaints likely to be litigated", "complaints", "NA", "2026-12-31", "progress", "Medium", False, None),
 ("OB-016", CODE, "تسوية الشكاوي بطريقة سريعة وعادلة خلال (١٠) أيام عمل من تلقي الشكوى", "تسوية الشكاوى خلال 10 أيام عمل من تلقيها", "Resolve complaints fairly within 10 working days", "complaints", "MS", "Continuous", "gap", "High", True, None),
 ("OB-017", CODE, "شرح آلية رفع وتقديم الشكوى أو المطالبة إلى اللجان المشكلة بموجب المادة (٢٠) من نظام مراقبة شركات التأمين التعاوني", "شرح آلية التصعيد إلى لجان الفصل في المنازعات للعميل", "Explain escalation route to the insurance dispute committees", "complaints", "MS", "2026-12-20", "pending", "Medium", True, "نص رسالة الإغلاق المحدث"),
 ("OB-018", IMPL, "يجب أن تكون وثيقة التأمين مكتوبة بخط واضح ولغة يسهل فهمها من عامة الناس", "صياغة الوثيقة بخط واضح ولغة يفهمها عامة الناس", "Policy wording in clear print and plain language", "disclosure", "TQ", "2027-01-15", "progress", "Medium", True, None),
 ("OB-019", CODE, "أن تكون مكتوبة باللغة العربية مع إمكانية توفيرها باللغة الانكليزية بناءً على طلب العميل", "إصدار نماذج الوثائق بالعربية مع توفير الإنجليزية عند الطلب", "Issue policy forms in Arabic, English on request", "disclosure", "TQ", "Continuous", "compliant", "Low", True, "نماذج الوثائق المعتمدة"),
 ("OB-020", CODE, "قبل قبول طلب الحصول على وثيقة تأمين، يجب أن تزود الشركات العملاء بناءً على طلبهم بالأحكام والشروط الأساسية للمنتج والخدمة التي سيتم شراؤها", "الإفصاح عن الأحكام والشروط الأساسية قبل قبول طلب التأمين", "Disclose key terms before accepting the application", "disclosure", "TQ", "Continuous", "progress", "High", True, None),
 ("OB-021", IMPL, "يُزوﱠد العميل بإشعار تغطية مؤقت حتى يتم إصدار الوثيقة ويُزوﱠد العميل بنسخة منها خلال ثلاثين يوماً من تاريخ بداية التغطية", "تسليم نسخة الوثيقة للعميل خلال 30 يوماً من بداية التغطية", "Deliver the policy copy within 30 days of cover start", "disclosure", "TQ", "Continuous", "compliant", "Medium", True, "سجل إصدار الوثائق"),
 ("OB-022", CODE, "يجب على الشركات إشعار العميل بتاريخ تجديد أو انتهاء وثيقة التأمين قبل وقت كافِ ليتمكن العميل من التجديد أو الحصول على تغطية من شركة أخرى", "إشعار العميل بموعد التجديد أو الانتهاء قبل وقت كافٍ", "Notify renewal or expiry date in good time", "policy", "TQ", "Continuous", "compliant", "Medium", True, "حملة إشعارات التجديد"),
 ("OB-023", MOTOR, "ويجب على الشركة إشعار المؤمَّن له قبل موعد تاريخ انتهاء الوثيقة بعشرين يوم عمل", "مركبات: إشعار المؤمن له قبل انتهاء الوثيقة بعشرين يوم عمل", "Motor: notify policyholder 20 working days before expiry", "policy", "LM", "Continuous", "gap", "Medium", True, None),
 ("OB-024", IMPL, "لا يجوز للشركة إلغاء التأمين ساري المفعول، ما لم تنص وثيقة التأمين على حق الشركة في ذلك", "عدم إلغاء التأمين الساري إلا بنص في الوثيقة ورد الاشتراك عن المدة المتبقية", "No cancellation of in-force cover unless the policy allows it; refund unexpired premium", "policy", "TQ", "Continuous", "compliant", "High", True, "مراجعة بنود الإلغاء 2026"),
 ("OB-025", IMPL, "وأن يكون الحد الأدنی للمهلة المعطاة للمؤمَّن له ثلاثين يوماً", "منح المؤمن له مهلة 30 يوماً على الأقل قبل الإلغاء", "Give at least 30 days' notice before cancellation", "policy", "TQ", "Continuous", "progress", "High", True, None),
 ("OB-026", CODE, "يجب دفع المبالغ المستحقة للعملاء نتيجة لإلغاء وثيقة التأمين بدون تأخير غير مبرر", "رد المبالغ المستحقة عند الإلغاء دون تأخير", "Pay cancellation refunds without undue delay", "policy", "FN", "Continuous", "pending", "Medium", True, "تسوية الاستردادات - أكتوبر"),
 ("OB-027", MOTOR, "وذلك خلال ثلاثة أيام عمل من تاريخ علم الشركة بحدوث أي من الحالات المذكورة في مقدمة الفقرة", "مركبات: إعادة الاشتراك المتبقي عبر الآيبان خلال 3 أيام عمل من حالة الإلغاء", "Motor: refund remaining premium via IBAN within 3 working days", "policy", "FN", "Continuous", "gap", "High", True, None),
 ("OB-028", IMPL, "يجب أن يكون لدى الشركة أسباب مقنعة لعدم قبول التأمين أو إلغائه أو عدم تجديده", "توثيق أسباب مقنعة لرفض التأمين أو إلغائه أو عدم تجديده", "Document sound reasons for declining, cancelling or not renewing", "fair", "TQ", "Continuous", "progress", "Medium", True, None),
 ("OB-029", IMPL, "فيجب التعامل  مع المطالبة وفقاً للإجراءات الواردة في اللائحة المطبقة على مطالبات العملاء الآخرين وبدون معاملة تفضيلية", "معاملة مطالبات أعضاء المجلس والإدارة دون أي تفضيل", "Handle board/executive claims with no preferential treatment", "fair", "NA", "Continuous", "compliant", "Medium", True, "سجل الأطراف ذات العلاقة"),
 ("OB-030", IMPL, "تكوين إدارة للرقابة النظامية أو تعيين مراقب نظامي للتحقق من الالتزام بتطبيق الأنظمة والتعليمات", "تكوين إدارة للرقابة النظامية ترتبط بلجنة المراجعة", "Maintain a compliance function reporting to the audit committee", "governance", "NA", "Continuous", "compliant", "High", False, "قرار المجلس بتعيين المراقب النظامي"),
 ("OB-031", IMPL, "على الشركة وأصحاب المهن الحرة وضع وتطبيق إجراءات مكتوبة للرقابة الداخلية", "وضع وتطبيق إجراءات مكتوبة للرقابة الداخلية", "Maintain written internal-control procedures", "governance", "AD", "2027-01-31", "progress", "Medium", False, None),
 ("OB-032", CODE, "يجب أن تحتفظ الشركات بسجلات ملائمة لإثبات التزامها بهذه اللائحة", "الاحتفاظ بسجلات المطالبات والشكاوى والإلغاء لمدة 10 سنوات", "Keep claims, complaints and cancellation records for 10 years", "governance", "LM", "Continuous", "compliant", "Low", False, "سياسة حفظ السجلات"),
 ("OB-033", CODE, "يجب ألا تُفصح لأي طرف ثالث دون تصريح مسبق من المؤسسة", "عدم الإفصاح عن بيانات العملاء لأي طرف ثالث دون تصريح", "Do not disclose customer data to third parties without approval", "data", "LM", "Continuous", "progress", "High", True, None),
 ("OB-034", IMPL, "على وسيط التأمين ووكيل التأمين واستشاري التأمين تقديم المشورة التأمينية السليمة للمؤمَّن لهم", "إلزام الوسطاء والوكلاء المتعاقد معهم بتقديم مشورة سليمة", "Ensure contracted brokers and agents give sound advice", "intermediaries", "NA", "2026-12-15", "pending", "Medium", True, "ملحق عقود الوكلاء"),
 ("OB-035", CODE, "يجب على شركات المهن الحرة التي ترتب عقد التأمين الإفصاح للعميل عند البيع عن كافة العمولات", "إفصاح الوسيط أو الوكيل للعميل عند البيع عن كافة العمولات", "Broker/agent discloses all commissions to the customer at point of sale", "intermediaries", "NA", "Continuous", "gap", "Medium", True, None),
 # Added for the applicability questionnaire: line- and licence-specific obligations (verbatim, verified like the rest).
 ("OB-036", CODE, "يجب أن تنص كل وثيقة تأمين تغطي \"تأمين الحماية والادخار\" على مدة زمنية للنظر في الوثيقة قدرها ٢١ يوماً على الأقل", "حماية وادخار: مهلة 21 يوماً على الأقل لمراجعة الوثيقة بعد تسليمها", "Protection & savings: free-look period of at least 21 days", "disclosure", "TQ", "Continuous", "pending", "High", True, None),
 ("OB-037", CODE, "يجب على الشركات التي تقوم ببيع وثائق تأمين الحماية والادخار أن تستكمل نموذج تقصي حقائق العميل", "حماية وادخار: استكمال نموذج تقصي حقائق العميل وتوقيعه", "Protection & savings: complete and sign a customer fact-find", "fair", "TQ", "Continuous", "pending", "Medium", True, None),
 ("OB-038", IMPL, "تعيين متخصص في إدارة المخاطر لفرع تأمين الحماية والادخار مستقل عن الفروع الأخرى", "حماية وادخار: متخصص مخاطر مستقل لهذا الفرع", "Protection & savings: dedicated risk specialist for the line", "governance", "NA", "Continuous", "pending", "Medium", False, None),
 ("OB-039", CODE, "بالنسبة لكافة وثائق تأمين الحماية والادخار، يجب أن تقدم شركات التأمين بياناً سنوياً للعملاء", "حماية وادخار: بيان سنوي لكل عميل", "Protection & savings: annual statement to each customer", "disclosure", "TQ", "2027-01-31", "pending", "Medium", True, None),
 ("OB-040", IMPL, "على وسيط التأمين ووكيل التأمين أن يقدما إلى المؤسسة البيانات والتقارير الآتية", "وسطاء ووكلاء: تقديم البيانات والتقارير نصف السنوية إلى الجهة الرقابية", "Brokers/agents: semi-annual statements to the supervisor", "intermediaries", "NA", "2026-12-31", "pending", "Medium", False, None),
]

# Applicability metadata used by the onboarding questionnaire (front end filters the register with it).
# addressee: who the text addresses (insurer | intermediary | all). lines: None = every line of business.
# judge: answers that make the item a judgement call for the compliance officer, with the reason.
MOTOR_IDS = {"OB-010", "OB-011", "OB-012", "OB-013", "OB-023", "OB-027"}
PNS_IDS = {"OB-036", "OB-037", "OB-038", "OB-039"}
INTERMEDIARY_IDS = {"OB-035", "OB-040"}
INSURER_ONLY = {"OB-001", "OB-002", "OB-003", "OB-004", "OB-005", "OB-006", "OB-007", "OB-008", "OB-009", "OB-018", "OB-019",
                "OB-021", "OB-022", "OB-024", "OB-025", "OB-026", "OB-028", "OB-029", "OB-030", "OB-038", "OB-039"} | MOTOR_IDS
JUDGE = {
    "OB-004": {"when": "outsource", "ar": "تسندون جزءاً من المطالبات لطرف ثالث: هل تكفي إدارة الطرف الثالث لتحقيق شرط «تكوين إدارة لتسوية المطالبات»؟", "en": "You outsource part of claims handling: does the TPA arrangement satisfy the 'claims department' requirement?"},
    "OB-033": {"when": "digital", "ar": "البيع الرقمي يمرّر بيانات العملاء عبر منصات ومزودين: حدّدوا أي مشاركة تحتاج تصريحاً مسبقاً.", "en": "Digital sales pass customer data through platforms and vendors: decide which sharing needs prior approval."},
    "OB-034": {"when": "insurer", "ar": "النص يخاطب الوسيط والوكيل، لكنكم تبيعون عبر وكلاء متعاقدين: قرروا هل تتابعونه تعاقدياً.", "en": "The text addresses brokers and agents, but you sell through contracted agents: decide whether to track it contractually."},
}


def applicability(oid):
    a = {"addressee": "intermediary" if oid in INTERMEDIARY_IDS else ("insurer" if oid in INSURER_ONLY else "all"),
         "lines": ["motor"] if oid in MOTOR_IDS else (["pns"] if oid in PNS_IDS else None)}
    if oid in JUDGE:
        a["judge"] = JUDGE[oid]
    return a


def main():
    server.load_corpus()
    out, missing = [], []
    for (oid, reg, q, tar, ten, cat, owner, due, status, risk, ben, ev) in ROWS:
        hit = None
        for c in server.CORPUS:
            if c["reg_id"] != reg:
                continue
            ok, span = server.verify_quote(q, c["text"])
            if ok:
                hit = (c, span); break
        if not hit:
            missing.append((oid, q)); continue
        c, span = hit
        out.append({"id": oid, "title_ar": tar, "title_en": ten, "cat": cat, "owner": owner, "due": due, "status": status,
                    "risk": risk, "beneficiary": ben, "evidence": ev, "reg_id": reg, "reg_title": c["reg_title"],
                    "article": c["heading"].split(" (جزء")[0], "chunk_id": c["id"], "quote": c["text"][span[0]:span[1]],
                    "source_url": c["url"], "verified": True, "applicability": applicability(oid)})
    if missing:
        print("QUOTES NOT FOUND:", missing); sys.exit(1)
    p = os.path.join(server.DATA, "register_seed.json")
    json.dump({"generated": "2026-12-04", "entity": "مظلة للتأمين التعاوني (شركة افتراضية)", "obligations": out},
              open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("wrote", len(out), "verified obligations ->", p)


if __name__ == "__main__":
    main()
