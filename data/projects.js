/* تفاصيل إضافة مشروع أو صورة في guide-ar.html. استخدم أعمالًا مصرحًا بمشاركتها فقط. */
PORTFOLIO.categories = [
  { id: 'excel-reports', title: { ar: 'تقارير Excel', en: 'Excel Reports' } },
  { id: 'data-cleaning', title: { ar: 'تنظيف البيانات', en: 'Data Cleaning' } },
  { id: 'accounting', title: { ar: 'المحاسبة', en: 'Accounting' } },
  { id: 'customer-settlements', title: { ar: 'تصفيات العملاء', en: 'Customer Settlements' } },
  { id: 'transportation-custody', title: { ar: 'عهدة النقل', en: 'Transportation Custody' } },
  { id: 'cheques', title: { ar: 'الشيكات', en: 'Cheques' } },
];
// لقطات من ملفات Excel حقيقية بُنيت لهذا المعرض. الأسماء والأرقام توضيحية، وكل ملف قابل للتنزيل.
PORTFOLIO.samples = [
  {
    id: 'bank-reconciliation-sheet', category: 'accounting', sample: true,
    title: { ar: 'مطابقة بنكية شهرية', en: 'Monthly Bank Reconciliation' },
    description: { ar: 'مطابقة كشف البنك مع دفتر الأستاذ في ورقتين: البنود غير المطابقة، ثم تصفية الرصيدين حتى فرق صفر.', en: 'Bank statement matched to the general ledger across two sheets: unmatched items, then a tie-out of both balances to zero.' },
    details: {
      ar: 'الورقة الأولى فيها حركة البنك، والدفاتر بتتسحب بمعادلة VLOOKUP من ورقة دفتر الأستاذ بالمرجع، فمافيش رقم مكتوب مرتين. البنود غير المطابقة خلية منها فاضية والفرق بيطلع لوحده، وتحت الجدول تصفية للرصيدين بتنتهي بفرق صفر، وجنبها رسم بياني للمقارنة. الملف جاهز بالمعادلات كلها، والأسماء والأرقام توضيحية.',
      en: 'The first sheet holds the bank movement, and ledger amounts are pulled with VLOOKUP from a separate ledger sheet by reference, so no figure is typed twice. Unmatched rows keep one side empty and the difference calculates itself; below the table a tie-out walks both balances to a zero difference, with a comparison chart beside it. The workbook ships with every formula in place; names and figures are illustrative.'
    },
    tools: ['Microsoft Excel', 'VLOOKUP', 'SUMIF', { ar: 'رسم بياني', en: 'Chart' }],
    file: 'assets/samples/Ahmed-Elkasrawy-Bank-Reconciliation-Sample.xlsx',
    images: [{ src: 'assets/samples/bank-reconciliation.webp', alt: { ar: 'صفحة تقرير المطابقة البنكية ببيانات توضيحية', en: 'Bank reconciliation report page with illustrative data' } }],
  },
  {
    id: 'order-tracking-sheet', category: 'excel-reports', sample: true,
    title: { ar: 'متابعة الأوردرات وحالة التنفيذ', en: 'Order Tracking & Delivery Status' },
    description: { ar: 'سبعة أوردرات على مراحل التنفيذ: ملخص لكل مرحلة، والطلبات المتأخرة بعددها وقيمتها ونسبتها، ورسم بياني للمقارنة.', en: 'Seven orders across the delivery stages: a summary per stage, late orders with their count, value and share, and a comparison chart.' },
    details: {
      ar: 'كل أوردر بتاريخه وعميله وحالته وقيمته، وأيام التأخر بتتحسب بمعادلة من تاريخ التقرير مش مكتوبة بالإيد. تحت الجدول ملخص للمراحل بمعادلات COUNTIF و SUMIF، وعدد وقيمة الطلبات المتأخرة بمعادلات COUNTIFS و SUMIF، والنسبة بتطلع لوحدها. إجمالي الجدول بيطابق مجموع المراحل، والملف جاهز بالمعادلات كلها، والأسماء والأرقام توضيحية.',
      en: 'Each order carries its date, client, stage and value, and the days late come from a formula against the report date instead of being typed in. Below the table a stage summary uses COUNTIF and SUMIF, the late orders and their value use COUNTIFS and SUMIF, and the share calculates itself. The table total matches the stage total, and the workbook ships with every formula in place; names and figures are illustrative.'
    },
    tools: ['Microsoft Excel', 'COUNTIFS', 'SUMIF', { ar: 'رسم بياني', en: 'Chart' }],
    file: 'assets/samples/Ahmed-Elkasrawy-Order-Tracking-Sample.xlsx',
    images: [{ src: 'assets/samples/order-tracking.webp', alt: { ar: 'صفحة تقرير متابعة الأوردرات ببيانات توضيحية', en: 'Order tracking report page with illustrative data' } }],
  },
  {
    id: 'client-settlement-sheet', category: 'customer-settlements', sample: true,
    title: { ar: 'تصفية حساب عميل', en: 'Client Account Settlement' },
    description: { ar: 'تصفية شهرية لعميل واحد: النقلات والنولون والكارتة والعهدة والرصيد السابق في ورقة واحدة.', en: 'A monthly settlement for one client: trips, haulage rate, card fee, advances and the previous balance on one sheet.' },
    details: {
      ar: 'كل نقلة مسجّلة بتاريخها وطريقها وعدد نقلاتها وسعرها، والمستحق بيتحسب بمعادلات: (عدد النقلات × السعر) + الكارتة − العهدة. الورقة بتنتهي بملخص للرصيد السابق والمدفوعات والرصيد النهائي، والأرقام المخصومة باللون الأحمر. النموذج مبني كملف Excel حقيقي، والأسماء والأرقام توضيحية.',
      en: 'Every trip is logged with its date, route, trip count and rate, and formulas work out the amount due: (trips × rate) + card fee − advance. The sheet closes with a summary of the previous balance, payments and the final balance, with deductions in red. Built as a real Excel workbook; names and figures are illustrative.'
    },
    tools: ['Microsoft Excel', { ar: 'معادلات', en: 'Formulas' }, 'SUM'],
    file: 'assets/samples/Ahmed-Elkasrawy-Client-Settlement-Sample.xlsx',
    images: [{ src: 'assets/samples/client-settlement.webp', alt: { ar: 'لقطة من ورقة تصفية حساب عميل ببيانات توضيحية', en: 'Screenshot of the client settlement sheet with illustrative data' } }],
  },
  {
    id: 'salt-custody-sheet', category: 'transportation-custody', sample: true,
    title: { ar: 'عهدة نقل ملح ٢٠٢٦', en: 'Salt Haulage Custody Sheet' },
    description: { ar: 'سجل عهدة شهري: كل عهدة على رقم السيارة وتاريخ النقلة، وأوراق العميل ملوّنة حسب حالتها.', en: 'A monthly custody record: every advance tied to a truck and trip date, with client papers colour-coded by status.' },
    details: {
      ar: 'العهدة مسجّلة على اسم السائق ورقم السيارة ونفس تاريخ النقلة، وعدد النقلات وقيمة العهدة لكل سطر. الأبيض يعني أوراق ما زالت مع العميل، والأزرق يعني أوراق استُلمت وأُقفلت. أسفل الورقة ملخص بعدد النقلات وإجمالي العهدة وقيمة العهد غير المقفلة بمعادلات COUNTIF و SUMIF.',
      en: 'Each advance sits against a driver, a truck number and the trip date, with the trip count and advance value on every line. White rows are papers still with the client; blue rows are papers received and closed. A summary at the bottom totals trips, advance value and unsettled amounts using COUNTIF and SUMIF. Names and figures are illustrative.'
    },
    tools: ['Microsoft Excel', 'COUNTIF', 'SUMIF'],
    file: 'assets/samples/Ahmed-Elkasrawy-Salt-Custody-Sample.xlsx',
    images: [{ src: 'assets/samples/salt-custody.webp', alt: { ar: 'لقطة من سجل عهدة نقل ملح ببيانات توضيحية', en: 'Screenshot of the salt custody sheet with illustrative data' } }],
  },
  {
    id: 'cheque-tracker-sheet', category: 'cheques', sample: true,
    title: { ar: 'متابعة الشيكات والاستحقاقات', en: 'Cheque Tracking & Due Dates' },
    description: { ar: 'كل شيك بتاريخ استحقاقه وحالته، مع ملخص للمحصل والقائم والمتأخر والمرتجع.', en: 'Every cheque with its due date and status, plus a summary of collected, outstanding, overdue and returned amounts.' },
    details: {
      ar: 'الورقة بترتّب الشيكات حسب تاريخ الاستحقاق، وكل حالة بلونها: محصل أخضر، قائم أصفر، متأخر ومرتجع أحمر. المبلغ المتبقي لكل شيك بيتحدّث بعد كل تحصيل، والملخص بيجمع كل حالة لوحدها بمعادلة SUMIF، والحالات الملوّنة بتخلّي المراجعة الأسبوعية أسرع.',
      en: 'Cheques are listed by due date and colour-coded by status: collected in green, outstanding in amber, overdue and returned in red. The remaining amount updates after each collection, and the summary totals each status separately with SUMIF, so the weekly review takes a glance. Names and figures are illustrative.'
    },
    tools: ['Microsoft Excel', 'SUMIF', { ar: 'تنسيق شرطي', en: 'Conditional formatting' }],
    file: 'assets/samples/Ahmed-Elkasrawy-Cheque-Tracker-Sample.xlsx',
    images: [{ src: 'assets/samples/cheque-tracker.webp', alt: { ar: 'لقطة من ورقة متابعة الشيكات ببيانات توضيحية', en: 'Screenshot of the cheque tracker with illustrative data' } }],
  },
  {
    id: 'monthly-expenses-sheet', category: 'excel-reports', sample: true,
    title: { ar: 'تقرير المصاريف الشهرية', en: 'Monthly Expenses Report' },
    description: { ar: 'مقارنة مصاريف شهرين ببند بند: الفرق ونسبة التغير ورسم بياني وتلخيص لأعلى بند.', en: 'Two months of expenses compared line by line: the difference, the percentage change, a chart and a summary of the biggest item.' },
    details: {
      ar: 'كل بند مصروف جنب بعضه للشهرين، والفرق ونسبة التغير بيتحسبوا بمعادلات، والبنود الجديدة بتتعلم بكلمة «جديد» بدل قسمة على صفر. تحت الجدول رسم بياني للمصاريف حسب البند، وعلى الجنب تلخيص لأعلى بند وأكبر زيادة وعدد البنود بمعادلات INDEX و MATCH.',
      en: 'Each expense line sits beside the previous month, with the difference and percentage change calculated by formula, and new lines marked instead of dividing by zero. A chart under the table shows spending by category, and a side summary uses INDEX and MATCH to name the biggest item and the largest increase. Figures are illustrative.'
    },
    tools: ['Microsoft Excel', { ar: 'جداول ورسوم', en: 'Charts' }, 'INDEX/MATCH'],
    file: 'assets/samples/Ahmed-Elkasrawy-Monthly-Expenses-Sample.xlsx',
    images: [{ src: 'assets/samples/monthly-expenses.webp', alt: { ar: 'لقطة من تقرير المصاريف الشهرية ببيانات توضيحية', en: 'Screenshot of the monthly expenses report with illustrative data' } }],
  }

];

// معاينات المشاريع صور حقيقية من التقارير نفسها. الأسماء والأرقام توضيحية وليست لبيانات عملاء.
PORTFOLIO.projects = [
  {
    id: 'inventory-custody-ledger', category: 'transportation-custody', sample: true,
    title: { ar: 'سجل الجرد والعهد', en: 'Inventory & Custody Ledger' },
    description: { ar: 'سجل Excel لترتيب الأصناف ومتابعة العهدة حسب الموقع والحالة.', en: 'An Excel sample for organizing stock and tracking custody by location and condition.' },
    details: { ar: 'يوضح النموذج طريقة ترتيب سجلات الأصناف والعهدة حسب الموقع وحالة الصنف، لتسهيل الجرد والمراجعة. الصورة مأخوذة من التقرير نفسه، والأسماء والأرقام توضيحية.', en: 'The sample shows how to organize inventory and custody records by location and condition for easier review. The preview is taken from the report itself; names and figures are illustrative.' },
    tools: ['Microsoft Excel'],
    file: 'assets/projects/Ahmed-Elkasrawy-Inventory-Ledger.pdf',
    images: [{ src: 'assets/projects/inventory.webp', alt: { ar: 'صفحة تقرير سجل الجرد والعهد', en: 'Inventory and custody ledger report page' } }],
  },
  {
    id: 'cheque-tracking', category: 'cheques', sample: true,
    title: { ar: 'متابعة الشيكات والاستحقاقات', en: 'Cheque Tracking & Due Dates' },
    description: { ar: 'متابعة مواعيد الاستحقاق وحالة الشيكات في سجل واحد.', en: 'An Excel sample for tracking cheque due dates and payment status in one place.' },
    details: { ar: 'يرتّب السجل الشيكات حسب الاستحقاق ويجمع حالاتها في مكان واحد للمراجعة. الصورة مأخوذة من التقرير نفسه، والأسماء والأرقام توضيحية.', en: 'The register organizes cheques by due date and keeps their status easy to review. The preview is taken from the report itself; names and figures are illustrative.' },
    tools: ['Microsoft Excel'],
    file: 'assets/projects/Ahmed-Elkasrawy-Cheque-Tracking.pdf',
    images: [{ src: 'assets/projects/cheques.webp', alt: { ar: 'صفحة تقرير متابعة الشيكات', en: 'Cheque tracking report page' } }],
  },
  {
    id: 'invoicing-collections', category: 'customer-settlements', sample: true,
    title: { ar: 'الفواتير والتحصيلات', en: 'Invoicing & Collections' },
    description: { ar: 'تنظيم الفواتير والتحصيلات لتسهيل مراجعة أرصدة العملاء.', en: 'An Excel sample for organizing invoices and collections to review customer balances.' },
    details: { ar: 'يوضح النموذج طريقة ترتيب الفواتير والتحصيلات ومراجعة المتبقي. الصورة مأخوذة من التقرير نفسه، والأسماء والأرقام توضيحية.', en: 'The sample shows how to organize invoices and collections and review outstanding balances. The preview is taken from the report itself; names and figures are illustrative.' },
    tools: ['Microsoft Excel'],
    file: 'assets/projects/Ahmed-Elkasrawy-Invoicing-Collections.pdf',
    images: [{ src: 'assets/projects/invoicing.webp', alt: { ar: 'صفحة تقرير الفواتير والتحصيلات', en: 'Invoicing and collections report page' } }],
  },
  {
    id: 'monthly-expenses', category: 'excel-reports', sample: true,
    title: { ar: 'تقرير المصاريف الشهرية', en: 'Monthly Expenses Report' },
    description: { ar: 'تجميع سجلات المصروفات حسب البند والشهر لتسهيل المراجعة.', en: 'An Excel sample for grouping expense records by category and month.' },
    details: { ar: 'يعرض النموذج هيكلًا لتجميع بنود المصروفات ومراجعتها شهريًا. الصورة مأخوذة من التقرير نفسه، والأسماء والأرقام توضيحية.', en: 'The sample provides a structure for grouping expenses and reviewing them month by month. The preview is taken from the report itself; names and figures are illustrative.' },
    tools: ['Microsoft Excel'],
    file: 'assets/projects/Ahmed-Elkasrawy-Monthly-Expenses.pdf',
    images: [{ src: 'assets/projects/expenses.webp', alt: { ar: 'رسم لتخطيط تقرير المصاريف، بدون بيانات', en: 'Monthly expenses report page' } }],
  },
];
