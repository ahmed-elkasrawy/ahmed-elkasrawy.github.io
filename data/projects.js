/* تفاصيل إضافة مشروع أو صورة في guide-ar.html. استخدم أعمالًا مصرحًا بمشاركتها فقط. */
PORTFOLIO.categories = [
  { id: 'excel-reports', title: { ar: 'تقارير Excel', en: 'Excel Reports' } },
  { id: 'data-cleaning', title: { ar: 'تنظيف البيانات', en: 'Data Cleaning' } },
  { id: 'accounting', title: { ar: 'المحاسبة', en: 'Accounting' } },
  { id: 'customer-settlements', title: { ar: 'تصفيات العملاء', en: 'Customer Settlements' } },
  { id: 'transportation-custody', title: { ar: 'عهدة النقل', en: 'Transportation Custody' } },
  { id: 'cheques', title: { ar: 'الشيكات', en: 'Cheques' } },
];
// كل مشروع كارت واحد: صفحة تقرير للعرض + ملف Excel للتنزيل. الأسماء والأرقام توضيحية.
PORTFOLIO.projects = [
  {
    id: 'company-dashboard', format: 'hero', category: 'excel-reports',
    title: { ar: 'لوحة متابعة الشركة', en: 'Company Performance Dashboard' },
    description: { ar: 'الميزانية والمصروف لكل قسم في صفحة واحدة: مؤشرات وأربعة رسوم.', en: 'Budget against spend per department on one page: tiles plus four chart types.' },
    details: {
      ar: 'الصفحة مُجمَّعة كلوحة: أربعة مؤشرات في الأعلى، ثم المصروف لكل قسم واتجاه الشهر ونسبة التنفيذ في رسم دائري، وأسفلها جدول الأقسام بالمتبقي. كل رقم في اللوحة يعود إلى المصدر نفسه: إجمالي الميزانية = مجموع الأقسام، والمتبقي = الميزانية − المصروف. الأسماء والأرقام توضيحية.',
      en: 'The page is laid out as a dashboard: four tiles on top, then spend per department, the month trend and the execution share as a donut, with the department table and its remaining balance underneath. Every figure traces to the same source: the budget total is the sum of the departments, and remaining is budget minus spend. The workbook recalculates all of it from the department table itself, with four real chart objects. Names and figures are illustrative.'
    },
    tools: ['Microsoft Excel', { ar: 'لوحة مؤشرات', en: 'Dashboard' }, 'SUMIF', { ar: 'رسوم متعددة', en: 'Multiple charts' }],
    pdf: 'assets/reports/company-dashboard.pdf',
    xlsx: 'assets/samples/Ahmed-Elkasrawy-Company-Dashboard-Sample.xlsx',
    images: [{ src: 'assets/cards/company-dashboard.webp', w: 1200, h: 1697, alt: { ar: 'لوحة متابعة الشركة ببيانات توضيحية', en: 'Company dashboard with illustrative data' } }],
  },  {
    id: 'bank-reconciliation', format: 'feature', category: 'accounting',
    title: { ar: 'مطابقة بنكية شهرية', en: 'Monthly Bank Reconciliation' },
    description: { ar: 'كشف البنك مقابل دفتر الأستاذ، ويُقفل الفرق حتى الصفر.', en: 'Bank statement against the general ledger, tied out to a zero difference.' },
    details: {
      ar: 'الورقة الأولى تضم حركة البنك، وتُستخرج حركة الدفاتر بمعادلة VLOOKUP من ورقة دفتر الأستاذ بالمرجع، فلا يُكتب أي رقم مرتين. في البنود غير المطابقة تبقى إحدى الخليتين فارغة، ويظهر الفرق تلقائيًا، وأسفل الجدول تصفية للرصيدين تنتهي بفرق صفر. الملف جاهز بجميع المعادلات، والأسماء والأرقام توضيحية.',
      en: 'The first sheet holds the bank movement, and ledger amounts are pulled with VLOOKUP from a separate ledger sheet by reference, so no figure is typed twice. Unmatched rows keep one side empty and the difference calculates itself; below the table a tie-out walks both balances to a zero difference. The workbook ships with every formula in place; names and figures are illustrative.'
    },
    tools: ['Microsoft Excel', 'VLOOKUP', 'SUMIF', { ar: 'رسم بياني', en: 'Chart' }],
    pdf: 'assets/reports/bank-reconciliation.pdf',
    xlsx: 'assets/samples/Ahmed-Elkasrawy-Bank-Reconciliation-Sample.xlsx',
    images: [{ src: 'assets/cards/bank-reconciliation.webp', w: 1200, h: 1697, alt: { ar: 'صفحة تقرير المطابقة البنكية ببيانات توضيحية', en: 'Bank reconciliation report page with illustrative data' } }],
  },
  {
    id: 'order-tracking', format: 'standard', category: 'excel-reports',
    title: { ar: 'متابعة الطلبات وحالة التنفيذ', en: 'Order Tracking & Delivery Status' },
    description: { ar: 'سبعة طلبات موزّعة على المراحل، والمتأخر منها بعدده وقيمته ونسبته.', en: 'Seven orders across the stages, with late orders counted, valued and shared.' },
    details: {
      ar: 'كل طلب بتاريخه وعميله وحالته وقيمته، وتُحسب أيام التأخر بمعادلة من تاريخ التقرير، لا تُكتب يدويًا. أسفل الجدول ملخص للمراحل بمعادلات COUNTIF و SUMIF، وعدد الطلبات المتأخرة وقيمتها بمعادلات COUNTIFS و SUMIF، وتظهر النسبة تلقائيًا. إجمالي الجدول يطابق مجموع المراحل، والأسماء والأرقام توضيحية.',
      en: 'Each order carries its date, client, stage and value, and the days late come from a formula against the report date instead of being typed in. Below the table a stage summary uses COUNTIF and SUMIF, the late orders and their value use COUNTIFS and SUMIF, and the share calculates itself. The table total matches the stage total; names and figures are illustrative.'
    },
    tools: ['Microsoft Excel', 'COUNTIFS', 'SUMIF', { ar: 'رسم بياني', en: 'Chart' }],
    pdf: 'assets/reports/order-tracking.pdf',
    xlsx: 'assets/samples/Ahmed-Elkasrawy-Order-Tracking-Sample.xlsx',
    images: [{ src: 'assets/cards/order-tracking.webp', w: 1200, h: 1697, alt: { ar: 'صفحة تقرير متابعة الطلبات ببيانات توضيحية', en: 'Order tracking report page with illustrative data' } }],
  },
  {
    id: 'ageing-statement', format: 'standard', category: 'accounting',
    title: { ar: 'أعمار الديون وكشف حساب عميل', en: 'Debt Ageing & Customer Statement' },
    description: { ar: 'أرصدة العملاء مقسّمة على شرائح التأخر ٣٠/٦٠/٩٠+.', en: 'Customer balances split into 30, 60 and 90+ day buckets.' },
    details: {
      ar: 'كل فاتورة بتاريخ استحقاقها وأيام تأخرها محسوبة بمعادلة، ويُوزَّع المبلغ على شريحة التأخر الخاصة به. أسفل الجدول ملخص لكل شريحة وعدد العملاء، وكشف حساب عميل واحد يجمع الفواتير والمدفوعات ويُظهر الرصيد. الأسماء والأرقام توضيحية.',
      en: 'Every invoice carries its due date and a formula-calculated days-late figure, and its amount falls into the matching ageing bucket. Below the table each bucket is summarised with the customer count, and a single-customer statement gathers invoices and payments into one balance. Names and figures are illustrative.'
    },
    tools: ['Microsoft Excel', 'SUMIF', 'COUNTIFS', { ar: 'رسم بياني', en: 'Chart' }],
    pdf: 'assets/reports/ageing-statement.pdf',
    xlsx: 'assets/samples/Ahmed-Elkasrawy-Ageing-Statement-Sample.xlsx',
    images: [{ src: 'assets/cards/ageing-statement.webp', w: 1200, h: 1697, alt: { ar: 'صفحة تقرير أعمار الديون ببيانات توضيحية', en: 'Debt ageing report page with illustrative data' } }],
  },
  {
    id: 'cheque-tracking', format: 'standard', category: 'cheques',
    title: { ar: 'متابعة الشيكات والاستحقاقات', en: 'Cheque Tracking & Due Dates' },
    description: { ar: 'كل شيك بتاريخ استحقاقه وحالته، والملخص يجمع كل حالة على حدة.', en: 'Every cheque by due date and status, with each status totalled separately.' },
    details: {
      ar: 'تُرتّب الورقة الشيكات حسب تاريخ الاستحقاق، ولكل حالة لونها: محصل، قائم، متأخر، مرتجع. يُحدَّث المبلغ المتبقي لكل شيك بعد كل تحصيل، ويجمع الملخص كل حالة على حدة بمعادلة SUMIF. الأسماء والأرقام توضيحية.',
      en: 'Cheques are listed by due date and colour-coded by status: collected, outstanding, overdue and returned. The remaining amount updates after each collection, and the summary totals each status separately with SUMIF. Names and figures are illustrative.'
    },
    tools: ['Microsoft Excel', 'SUMIF', { ar: 'تنسيق شرطي', en: 'Conditional formatting' }],
    pdf: 'assets/reports/cheque-tracking.pdf',
    xlsx: 'assets/samples/Ahmed-Elkasrawy-Cheque-Tracker-Sample.xlsx',
    images: [{ src: 'assets/cards/cheque-tracking.webp', w: 1200, h: 1697, alt: { ar: 'صفحة تقرير متابعة الشيكات', en: 'Cheque tracking report page' } }],
  },
  {
    id: 'client-settlement', format: 'standard', category: 'customer-settlements',
    title: { ar: 'تصفية حساب عميل', en: 'Client Account Settlement' },
    description: { ar: 'النقلات والنولون والكارتة والعهدة والرصيد في ورقة واحدة.', en: 'Trips, haulage, card fees, advances and the balance on one sheet.' },
    details: {
      ar: 'كل نقلة مسجّلة بتاريخها وطريقها وعدد نقلاتها وسعرها، ويُحسب المستحق بمعادلات: (عدد النقلات × السعر) + الكارتة − العهدة. تنتهي الورقة بملخص للرصيد السابق والمدفوعات والرصيد النهائي، والأرقام المخصومة باللون الأحمر. الأسماء والأرقام توضيحية.',
      en: 'Every trip is logged with its date, route, trip count and rate, and formulas work out the amount due: (trips × rate) + card fee − advance. The sheet closes with a summary of the previous balance, payments and the final balance, with deductions in red. Names and figures are illustrative.'
    },
    tools: ['Microsoft Excel', { ar: 'معادلات', en: 'Formulas' }, 'SUM'],
    pdf: 'assets/reports/client-settlement.pdf',
    xlsx: 'assets/samples/Ahmed-Elkasrawy-Client-Settlement-Sample.xlsx',
    images: [{ src: 'assets/cards/client-settlement.webp', w: 1200, h: 1697, alt: { ar: 'لقطة من ورقة تصفية حساب عميل ببيانات توضيحية', en: 'Screenshot of the client settlement sheet with illustrative data' } }],
  },
  {
    id: 'monthly-expenses', format: 'compact', category: 'excel-reports',
    title: { ar: 'تقرير المصاريف الشهرية', en: 'Monthly Expenses Report' },
    description: { ar: 'مصاريف شهرين بند بند: الفرق ونسبة التغير وأعلى بند.', en: 'Two months line by line: the difference, the change and the biggest item.' },
    details: {
      ar: 'كل بند مصروف إلى جانب نظيره في الشهرين، ويُحسب الفرق ونسبة التغير بمعادلات، وتُعلَّم البنود الجديدة بدلًا من القسمة على صفر. أسفل الجدول رسم بياني للمصاريف حسب البند، وإلى جانبه تلخيص لأعلى بند وأكبر زيادة بمعادلات INDEX و MATCH. الأرقام توضيحية.',
      en: 'Each expense line sits beside the previous month, with the difference and percentage change calculated by formula, and new lines marked instead of dividing by zero. A chart under the table shows spending by category, and a side summary uses INDEX and MATCH to name the biggest item and the largest increase. Figures are illustrative.'
    },
    tools: ['Microsoft Excel', { ar: 'جداول ورسوم', en: 'Charts' }, 'INDEX/MATCH'],
    pdf: 'assets/reports/monthly-expenses.pdf',
    xlsx: 'assets/samples/Ahmed-Elkasrawy-Monthly-Expenses-Sample.xlsx',
    images: [{ src: 'assets/cards/monthly-expenses.webp', w: 1200, h: 1697, alt: { ar: 'لقطة من تقرير المصاريف الشهرية ببيانات توضيحية', en: 'Screenshot of the monthly expenses report with illustrative data' } }],
  },
  {
    id: 'custody-ledger', format: 'compact', category: 'transportation-custody',
    title: { ar: 'سجل العهد والجرد', en: 'Custody & Inventory Ledger' },
    description: { ar: 'عهدة على رقم السيارة وتاريخ النقلة، مع ملخص للعهد غير المقفلة.', en: 'Advances tied to a truck and trip date, with unsettled amounts summarised.' },
    details: {
      ar: 'العهدة مسجّلة على اسم السائق ورقم السيارة وتاريخ النقلة، وعدد النقلات وقيمة العهدة لكل سطر. يشير اللون الأبيض إلى أوراق ما زالت مع العميل، والأزرق إلى أوراق استُلمت وأُقفلت. أسفل الورقة ملخص بعدد النقلات وإجمالي العهدة وقيمة العهد غير المقفلة بمعادلات COUNTIF و SUMIF. الأسماء والأرقام توضيحية.',
      en: 'Each advance sits against a driver, a truck number and the trip date, with the trip count and advance value on every line. White rows are papers still with the client; blue rows are papers received and closed. A summary at the bottom totals trips, advance value and unsettled amounts with COUNTIF and SUMIF. Names and figures are illustrative.'
    },
    tools: ['Microsoft Excel', 'COUNTIF', 'SUMIF'],
    pdf: 'assets/reports/custody-ledger.pdf',
    xlsx: 'assets/samples/Ahmed-Elkasrawy-Salt-Custody-Sample.xlsx',
    images: [{ src: 'assets/cards/custody-ledger.webp', w: 1200, h: 1697, alt: { ar: 'صفحة تقرير سجل الجرد والعهد', en: 'Inventory and custody ledger report page' } }],
  },
  {
    id: 'pivot-sales', format: 'standard', category: 'excel-reports',
    title: { ar: 'تحليل مبيعات بجدول محوري', en: 'Pivot Sales Analysis' },
    description: { ar: 'المنطقة في الصفوف والشهر في الأعمدة، مع الإجماليات والترتيب.', en: 'Regions down the side, months across the top, with subtotals that add up.' },
    details: {
      ar: 'الجدول المحوري هو قلب الصفحة: المنطقة في الصفوف والشهر في الأعمدة، ويُجمع كل صف وكل عمود على حدة، والإجمالي العام واحد في الحالتين. إلى جانب الجدول رسم بياني للإجمالي الشهري، وقائمة الحقول ظاهرة في الأعلى ليتبيّن أنه جدول محوري حقيقي لا ملخص. الأرقام توضيحية.',
      en: 'The pivot grid is the centre of the page: regions down the rows, months across the columns, with every row and column subtotalling and both grand totals agreeing. A column chart of the monthly total sits beside it, and the field list is shown so it reads as a real pivot rather than a summary. Figures are illustrative.'
    },
    tools: ['Microsoft Excel', { ar: 'جدول محوري', en: 'PivotTable' }, 'SUMIFS', { ar: 'رسم بياني', en: 'Chart' }],
    pdf: 'assets/reports/pivot-sales.pdf',
    xlsx: 'assets/samples/Ahmed-Elkasrawy-Pivot-Sales-Sample.xlsx',
    images: [{ src: 'assets/cards/pivot-sales.webp', w: 1200, h: 1697, alt: { ar: 'صفحة تحليل مبيعات بجدول محوري', en: 'Pivot sales analysis page' } }],
  },
];
