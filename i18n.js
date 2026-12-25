/* ------------------------------------------------------------------
   A.z — two languages, one page.

   Every string the visitor can read lives here, in both languages, and
   the page is written in English so that it still reads correctly before
   this file runs. Switching language rewrites the marked elements in
   place rather than loading a second page, which keeps one set of URLs,
   one catalogue and one admin panel.

   Marking up an element:
     data-i18n="key"            → its text
     data-i18n-html="key"       → its markup (line breaks in headlines)
     data-i18n-attr="aria-label:key, placeholder:other.key"

   Persian is not simply English set right-to-left. Three rules are held
   to throughout: the script never takes negative letter-spacing, it
   needs more leading than a Latin grotesque, and digits stay Western so
   that prices, sizes and dimensions match the photographs.
------------------------------------------------------------------- */
(() => {
  'use strict';

  const DICT = {
    en: {
      /* document */
      'doc.title': 'A.z · The Night Salon',
      'doc.description': 'Discover the A.z selection of bags, eyewear, timepieces and headwear, with personal guidance on every piece.',
      'doc.ogDescription': 'The A.z perspective: bags, eyewear, timepieces and headwear, with personal guidance on the piece and colour you choose.',

      /* chrome */
      'skip': 'Skip to the gallery',
      'brand.home': 'A.z home',
      'brand.descriptor': 'Curated accessories',
      'nav.main': 'Main navigation',
      'nav.collections': 'Collections',
      'nav.advisory': 'The Advisory',
      'nav.advisoryLower': 'The advisory',
      'nav.questions': 'Questions',
      'nav.enquiry': 'Private enquiry',
      'lang.switch': 'فارسی',
      'lang.label': 'Change language',
      'menu.label': 'A.z navigation',
      'menu.homeLabel': 'Return to the A.z entrance',
      'menu.closeLabel': 'Close menu',
      'menu.sectionsLabel': 'Site sections',
      'menu.collectionsLabel': 'Open a collection',
      'menu.openCollection': 'Open the {collection} collection',
      'menu.toggle': 'Menu',
      'menu.openLabel': 'Open menu',
      'photo.controlsLabel': 'Photograph controls',
      'photo.fit': 'Fit image',
      'photo.fitLabel': 'Fit product photograph to screen',
      'photo.counter': 'Photograph {current} of {total}',
      'photo.frameLabel': 'Product photograph of {piece}. Use left and right arrow keys to browse.',

      /* hero */
      'hero.region': 'Cinematic collection gallery. Move to look, drag to turn, or choose an exhibit. Arrow keys choose collections. Enter opens the collection. Shift and arrow keys turn the view. Escape centres the view.',
      'hero.eyebrow': 'A.z / Private selection',
      'hero.title': 'The A.z<br>perspective.',
      'hero.lead': 'Bags, eyewear, timepieces and headwear.<br>Selected for a more personal wardrobe.',
      'hero.look': 'Look around',
      'hero.lookLabel': 'Interactive mouse view',
      'hero.on': 'On',
      'hero.off': 'Off',
      'hero.hint': 'Move to look. Drag to explore.',
      'hero.reset': 'Reset view',
      'hero.resetLabel': 'Reset gallery view',
      'hero.edit': 'The private edit',
      'hero.chooseLabel': 'Choose a featured collection',
      'hero.explore': 'Explore the collection',
      'hero.pause': 'Pause',
      'hero.pauseSuffix': ' autoplay',
      'hero.play': 'Play',
      'hero.pauseLabel': 'Pause automatic gallery motion',
      'hero.playLabel': 'Play automatic gallery motion',
      'hero.motionWord': 'Motion',
      'hero.motionOffSuffix': ' off',
      'hero.motionOffLabel': 'Gallery motion off. Reduced motion is enabled.',
      'hero.reducedNote': 'Automatic gallery motion is off because your device requests reduced motion. You can still choose any collection.',
      'hero.sceneFailed': 'That scene could not be loaded. You can still explore the current collection.',
      'hero.centred': 'Gallery view centred.',
      'det.askAdvisor': 'Ask your advisor',

      /* collections */
      'col.bags': 'Bags',
      'col.eyewear': 'Eyewear',
      'col.watches': 'Timepieces',
      'col.watchesShort': 'Watches',
      'col.headwear': 'Headwear',
      'col.bagsTitle': 'The Bags',
      'col.eyewearTitle': 'The Eyewear',
      'col.watchesTitle': 'The Timepieces',
      'col.headwearTitle': 'The Headwear',
      'col.bagsCopy': 'Shape, texture and proportion.',
      'col.eyewearCopy': 'A different point of view.',
      'col.watchesCopy': 'Every moment, considered.',
      'col.headwearCopy': 'An everyday signature.',
      'col.headwearCopyAlt': 'An understated signature.',

      'collections.kicker': 'A.z / The edit',
      'collections.title': 'The collections.',
      'collections.lead': 'Choose a collection.<br>Explore the original pieces, colours and closer views.',
      'collections.navLabel': 'Explore the four collections',
      'collections.browseLabel': 'Browse the A.z selection',
      'collections.browseBags': 'Browse the Bags collection',
      'collections.browseEyewear': 'Browse the Eyewear collection',
      'collections.browseWatches': 'Browse the Timepieces collection',
      'collections.browseHeadwear': 'Browse the Headwear collection',
      'collections.exploreShort': 'Explore collection',
      'collections.figures': 'Editorial studies.',
      'collections.figuresLead': 'Discover the original pieces inside each collection.',
      'col.bagsRole': 'Shoulder, crossbody & top-handle',
      'col.eyewearRole': 'Oval & rectangular frames',
      'col.watchesRole': 'A jewellery sensibility',
      'col.headwearRole': 'A sporting signature',
      'tp.kicker': 'A.z / A study in time',
      'tp.title': 'The art<br>within.',
      'tp.region': 'Interactive original mechanical watch study. Scroll or choose a view to separate its layers. Drag with the mouse to rotate; arrow keys turn the view and Escape resets it.',
      'tp.c1n': '01 / Form',
      'tp.c1h': 'Luxury, in every detail.',
      'tp.c1p': 'Emerald green. Fluted gold.<br>A sculpted white-metal bracelet.',
      'tp.c2n': '02 / Layers',
      'tp.c2h': 'Precision, revealed.',
      'tp.c2p': 'Sapphire, hands and dial separate.<br>One view into the layers beneath.',
      'tp.c3n': '03 / Within',
      'tp.c3h': 'A world in motion.',
      'tp.c3p': 'Follow the wheel train, jewelled pivots<br>and the fine spiral of the balance.',
      'tp.hint': 'Scroll to enter · Drag to rotate',
      'tp.phasesLabel': 'Choose a mechanical watch view',
      'tp.p1': 'Form',
      'tp.p2': 'Layers',
      'tp.p3': 'Within',
      'tp.look': 'Mouse view',
      'tp.continue': 'Continue',
      'tp.note': 'An original A.z mechanical study.',
      'tp.ref': '03 / Emerald',
      'tp.pieceName': 'A.z Emerald No.01',
      'tp.pieceLine': 'Our own design, built in the browser.<br>Not for sale \u2014 a study you can take apart.',
      'tp.priceValue': 'Not for sale',
      'tp.priceNote': 'A.z design study',
      'tp.ask': 'Ask about a timepiece',
      'tp.saveLabel': 'Save this study',
      'tp.s1': 'Sapphire<br>crystal',
      'tp.s2': 'Mechanical<br>movement',
      'tp.s3': 'Applied<br>indices',
      'tp.s4': 'Integrated<br>bracelet',
      'tp.tabsLabel': 'Timepiece information',
      'tp.tab1': 'Details',
      'tp.tab2': 'Specifications',
      'tp.tab3': 'How it was made',
      'tp.tab4': 'The timepieces we stock',
      'tp.panel1': 'The A.z Emerald No.01 is our own design, drawn and built here rather than photographed. The three views above take it apart: the finished watch, its layers separated, and the movement turning underneath. Drag it with the mouse to see the light move across the case.',
      'tp.k1': 'Case',
      'tp.v1': 'Yellow gold, 42 mm, polished bezel crown between two chamfers',
      'tp.k2': 'Dial',
      'tp.v2': 'Emerald green, engine-turned concentric guilloch\u00e9',
      'tp.k3': 'Indices',
      'tp.v3': 'Applied faceted gold, each on a polished plinth',
      'tp.k4': 'Bracelet',
      'tp.v4': 'Five-row white metal, polished centre and satin edges, folding clasp',
      'tp.k5': 'Crystal',
      'tp.v5': 'Flat sapphire with a date aperture at three',
      'tp.panel3': 'Every part you see is geometry, not a photograph: the case is turned on a lathe profile, the bracelet is built link by link along a curve, and the dial is drawn pixel by pixel into a texture. It runs in your browser with no model file to download, and it steps aside entirely on a slow connection or a phone saving data.',
      'tp.panel4': 'This study is not for sale. The timepiece we do recommend is in the catalogue, with its real photographs, its colours and the retailer we would buy it from.',
      'tp.browse': 'View the timepieces',
      'adv2.kicker': 'The advisory',
      'adv2.title': 'From selection to conversation.',
      'adv2.s1': 'Choose',
      'adv2.s1p': 'Compare original product photographs and colours. “Ask about this piece” adds your chosen model and colour to the note.',
      'adv2.s2': 'Review',
      'adv2.s2p': 'Read and edit your enquiry here. Then choose Gmail, an email app, copy or a text file.',
      'adv2.s3': 'Confirm',
      'adv2.s3p': 'Ask A.z about the current price, colour availability and next steps before you decide.',
      'adv2.action': 'Prepare your enquiry',
      'collections.groupLabel': 'The A.z collections',
      'collections.exploreBags': 'Explore the Bags collection',
      'collections.exploreEyewear': 'Explore the Eyewear collection',
      'collections.exploreWatches': 'Explore the Timepieces collection',
      'collections.exploreHeadwear': 'Explore the Headwear collection',

      /* material study */
      'material.kicker': 'The A.z perspective',
      'material.title': 'Details make<br>the difference.',
      'material.lead': 'A study of shape,<br>surface and proportion.',
      'material.mainAlt': 'An editorial study of dark texture and sculptural light',
      'material.mainCaption': 'Texture. Proportion. Detail.',
      'material.detailAlt': 'A close study of surface and material',
      'material.detailCaption': 'Another angle. A new perspective.',

      /* advisory */
      'advisory.kicker': 'Choosing with A.z',
      'advisory.title': 'An edited selection.<br>A personal decision.',
      'advisory.lead': 'A.z brings bags, eyewear, timepieces and headwear into one considered edit. Use the catalogue to look closely, then ask us about the piece and colour you have in mind.',
      'advisory.photoAlt': 'An atmospheric architectural study of a quiet salon',
      'advisory.statement': 'The piece.<br>The colour.<br>The details that matter to you.',
      'advisory.detail': 'The website is a catalogue. A listing helps you explore a piece; your conversation with A.z is where you confirm its current price, colour availability and how to proceed.',
      'advisory.start': 'Start your enquiry',
      'advisory.stepsLabel': 'How an A.z enquiry works',
      'advisory.step1Title': 'Choose a piece',
      'advisory.step1': 'Open a collection, compare the photographs and select a colour. “Ask about this piece” brings its name and colour into your note.',
      'advisory.step2Title': 'Review your enquiry',
      'advisory.step2': 'Read your note here first. Then choose Gmail in your browser, an email app, copy or a text download.',
      'advisory.step3Title': 'Confirm before deciding',
      'advisory.step3': 'Ask about the current price, colour availability and next steps. Preparing an enquiry does not place an order.',

      /* enquiry */
      'enq.kicker': 'A.z / Personal enquiries',
      'enq.title': 'The piece.<br>The colour.<br>Your questions.',
      'enq.lead': 'Start with a selection from the catalogue or tell us what you are looking for. Review your note on this page, then choose how to contact A.z.',
      'enq.expectation': 'Current price, colour availability and how to proceed are confirmed through conversation.',
      'enq.formTitle': 'Build your enquiry',
      'enq.collection': 'Collection',
      'enq.help': 'Help me choose',
      'enq.preferences': 'Piece, colour and questions',
      'enq.optional': '(optional)',
      'enq.placeholder': 'Tell us the piece or colour you are considering, and what you would like to know.',
      'enq.review': 'Review your enquiry',
      'enq.yourEnquiry': 'Your enquiry',
      'enq.edit': 'Edit note',
      'enq.to': 'To',
      'enq.subject': 'Subject',
      'enq.subjectValue': 'A.z private enquiry',
      'enq.note': 'This is your draft. Nothing has been sent and no order has been placed.',
      'enq.gmail': 'Open Gmail',
      'enq.gmailSub': 'Review and send in your browser',
      'enq.download': 'Download your note',
      'enq.downloadSub': 'Save an editable text file',
      'enq.mail': 'Open email app',
      'enq.copy': 'Copy enquiry',
      'enq.formNote': 'Choose an email app or copy your note. Review it here for Gmail and text-download options. You decide when to send it.',
      'enq.copied': 'Your enquiry has been copied.',
      'enq.copyFailed': 'Copying is unavailable. The text is selected below — copy it manually.',

      /* questions */
      'q.kicker': 'The practical details',
      'q.title': 'Choose with<br>a clear next step.',
      'q.q1': 'How do I check price and availability?',
      'q.a1': 'Select the piece and colour in the catalogue, then choose “Ask about this piece”. Its details are added to your enquiry. Use the conversation with A.z to confirm the current price, colour availability and how to proceed before you decide.',
      'q.q2': 'Can I compare different colours?',
      'q.a2': 'Yes. Use the colour options in the collection and product photographs to explore the colours shown. You can mention more than one colour in your enquiry.',
      'q.q3': 'Does reviewing an enquiry send a message or place an order?',
      'q.a3': 'No. Reviewing prepares your note on this page. You can edit it, choose how to contact A.z, and send it yourself when you are ready.',
      'q.q4': 'Do I need an installed email app?',
      'q.a4': 'No. Review your enquiry to open Gmail in your browser or download a text file. You can also copy the note into your preferred email service. An installed email app is an optional route.',

      /* catalogue */
      'cat.overline': 'A.z · The private selection',
      'cat.back': 'Back to the collection',
      'cat.close': 'Close',
      'cat.closeLabel': 'Close collection',
      'cat.browseLabel': 'Browse collections',
      'cat.find': 'Find your piece',
      'cat.searchPlaceholder': 'House, model or colour',
      'cat.clear': 'Clear',
      'cat.clearLabel': 'Clear search',
      'cat.refine': 'Refine selection',
      'cat.house': 'House',
      'cat.allHouses': 'All houses',
      'cat.colour': 'Colour',
      'cat.allColours': 'All colours',
      'cat.reset': 'Reset refinements',
      'cat.emptyOverline': 'The selection',
      'cat.emptyTitle': 'No pieces found.',
      'cat.emptyLead': 'Try another house, colour or search.',
      'cat.emptyReset': 'Reset the selection',
      'cat.serviceNote': 'A closer look, at your pace. Select a piece for photographs, colours and personal guidance.',
      'cat.photosLabel': 'Product photographs',
      'cat.chooseColour': 'Choose a colour',
      'cat.specs': 'Details & dimensions',
      'cat.enquire': 'Ask about this piece',
      'cat.enquireNote': 'For current price, availability and personal guidance.',
      'cat.retailer': 'Where A.z recommends buying it',
      'cat.viewPiece': 'View piece',
      'cat.photoUnavailable': 'Photograph unavailable',
      'cat.piece': 'piece',
      'cat.pieces': 'pieces',
      'cat.of': 'of',
      'cat.viewLarger': 'View larger',
      'cat.prev': 'Prev',
      'cat.next': 'Next',
      'cat.currentColour': 'Current colour',
      'cat.colours': 'colours',
      'cat.coloursFor': 'Colours for',
      'cat.discover': 'Discover',
      'cat.inColour': 'in',
      'cat.theCurrentColour': 'the current colour',
      'cat.view': 'view',
      'cat.viewPhoto': 'View photograph',
      'cat.thePiece': 'The piece',
      'cat.theRetailer': 'The retailer',
      'cat.theCollection': 'The collection',
      'cat.newTab': '— opens in a new tab',
      'menu.salon': 'The salon',
      'menu.close': 'Close',
      'menu.begin': 'Begin a private enquiry',
      'copy.done': 'Enquiry copied. Paste it into your preferred email service.',
      'copy.manual': 'Your enquiry is below. Select the text to copy it.',
      'photo.prevLabel': 'Previous product photograph',
      'photo.nextLabel': 'Next product photograph',
      'photo.enlargeLabel': 'Open full product photograph',
      'photo.missing': 'Photograph unavailable. Choose another view.',
      'photo.zoom': 'Zoom in',
      'photo.zoomLabel': 'Zoom product photograph',
      'photo.closeLabel': 'Close full product photograph',
      'photo.previous': 'Previous',
      'photo.prevFullLabel': 'Previous full product photograph',
      'photo.nextFullLabel': 'Next full product photograph',

      /* detail dialog */
      'det.closeLabel': 'Close piece details',
      'det.reference': 'The private selection',
      'det.colour': 'Colour',
      'det.service': 'Personal guidance on colour, availability and the next steps.',
      'det.enquire': 'Enquire about this piece',
      'det.back': 'Return to the salon',

      /* advice dialog */
      'adv.closeLabel': 'Close enquiry information',
      'adv.eyebrow': 'By appointment',
      'adv.title': 'A personal<br>consultation.',
      'adv.lead': 'Tell us which piece you are considering. We can help with colour, availability and the next steps.',
      'adv.write': 'Write to your advisor',
      'adv.brief': 'Prepare a detailed enquiry',
      'adv.note': 'Your email app opens an editable draft. Nothing is sent automatically.',

      /* footer */
      'foot.homeLabel': 'Return to A.z entrance',
      'foot.statement': 'The A.z edit.<br>Your choice to make.',
      'foot.navLabel': 'Footer navigation',

      /* drafted email */
      'mail.greeting': 'Hello A.z,',
      'mail.wants': 'I would like advice on',
      'mail.helpChoosing': 'help choosing a piece',
      'mail.considering': 'I am considering',
      'mail.inColour': 'in',

      /* status */
      'status.selected': 'selected.',
      'status.unavailable': 'That collection photograph is unavailable.'
    },

    fa: {
      /* On the register: Persian fashion speaks in loanwords. A buyer says
         کالکشن, not مجموعه; مدل, not قطعه. Persian headlines take no full
         stop, the ezafe is pronounced rather than typed, and a Latin word
         dropped into a Persian line reads as a seam — so model names and
         interface words are written in Persian script. Only the house
         signatures stay Latin, because that is how they appear on the
         product itself and how a buyer searches for them. */

      /* document */
      'doc.title': 'A.z · سالن شب',
      'doc.description': 'کالکشن A.z از کیف، عینک، ساعت و کلاه را ببینید، با راهنمایی شخصی دربارهٔ هر مدل.',
      'doc.ogDescription': 'نگاه A.z: کیف، عینک، ساعت و کلاه، با راهنمایی شخصی دربارهٔ مدل و رنگی که انتخاب می‌کنید.',

      /* chrome */
      'skip': 'رفتن به گالری',
      'brand.home': 'صفحهٔ نخست A.z',
      'brand.descriptor': 'اکسسوری‌های منتخب',
      'nav.main': 'منوی اصلی',
      'nav.collections': 'کالکشن‌ها',
      'nav.advisory': 'مشاوره',
      'nav.advisoryLower': 'مشاوره',
      'nav.questions': 'پرسش‌ها',
      'nav.enquiry': 'درخواست خصوصی',
      'lang.switch': 'English',
      'lang.label': 'تغییر زبان',
      'menu.label': 'منوی A.z',
      'menu.homeLabel': 'بازگشت به ورودی A.z',
      'menu.closeLabel': 'بستن منو',
      'menu.sectionsLabel': 'بخش‌های سایت',
      'menu.collectionsLabel': 'انتخاب کالکشن',
      'menu.openCollection': 'باز کردن کالکشن {collection}',
      'menu.toggle': 'منو',
      'menu.openLabel': 'باز کردن منو',
      'photo.controlsLabel': 'کنترل عکس‌ها',
      'photo.fit': 'نمای کامل',
      'photo.fitLabel': 'نمایش کامل عکس محصول',
      'photo.counter': 'عکس {current} از {total}',
      'photo.frameLabel': 'عکس محصول {piece}. برای دیدن عکس‌ها از کلیدهای جهت چپ و راست استفاده کنید.',

      /* hero */
      'hero.region': 'گالری سینمایی کالکشن‌ها. برای دیدن حرکت کنید، برای چرخاندن بکشید، یا یک کالکشن را انتخاب کنید. کلیدهای جهت‌دار کالکشن را عوض می‌کنند. Enter کالکشن را باز می‌کند. Shift با کلیدهای جهت‌دار نما را می‌چرخاند. Escape نما را وسط می‌آورد.',
      'hero.eyebrow': 'A.z / سلکشن خصوصی',
      'hero.title': 'نگاه<br>A.z',
      'hero.lead': 'کیف، عینک، ساعت و کلاه<br>انتخاب‌شده برای یک استایل شخصی‌تر',
      'hero.look': 'چرخاندن نما',
      'hero.lookLabel': 'نمای تعاملی با حرکت نشانگر',
      'hero.on': 'روشن',
      'hero.off': 'خاموش',
      'hero.hint': 'حرکت بدهید تا ببینید · بکشید تا بچرخانید',
      'hero.reset': 'بازنشانی نما',
      'hero.resetLabel': 'بازنشانی نمای گالری',
      'hero.edit': 'سلکشن خصوصی',
      'hero.chooseLabel': 'انتخاب کالکشن شاخص',
      'hero.explore': 'دیدن کالکشن',
      'hero.pause': 'توقف',
      'hero.pauseSuffix': ' پخش خودکار',
      'hero.play': 'پخش',
      'hero.pauseLabel': 'توقف حرکت خودکار گالری',
      'hero.playLabel': 'پخش حرکت خودکار گالری',
      'hero.motionWord': 'حرکت',
      'hero.motionOffSuffix': ' خاموش',
      'hero.motionOffLabel': 'حرکت گالری خاموش است. حالت کاهش حرکت فعال است.',
      'hero.reducedNote': 'حرکت خودکار گالری خاموش است چون دستگاه شما کاهش حرکت را خواسته است. هنوز می‌توانید هر کالکشنی را انتخاب کنید.',
      'hero.sceneFailed': 'این صحنه بارگذاری نشد. همچنان می‌توانید کالکشن فعلی را ببینید.',
      'hero.centred': 'نمای گالری وسط آمد.',
      'det.askAdvisor': 'از مشاور خود بپرسید',

      /* collections */
      'col.bags': 'کیف',
      'col.eyewear': 'عینک',
      'col.watches': 'ساعت',
      'col.watchesShort': 'ساعت',
      'col.headwear': 'کلاه',
      'col.bagsTitle': 'کیف‌ها',
      'col.eyewearTitle': 'عینک‌ها',
      'col.watchesTitle': 'ساعت‌ها',
      'col.headwearTitle': 'کلاه‌ها',
      'col.bagsCopy': 'فرم، بافت و تناسب',
      'col.eyewearCopy': 'یک زاویهٔ دیگر',
      'col.watchesCopy': 'هر لحظه، سنجیده',
      'col.headwearCopy': 'استایل هر روز',
      'col.headwearCopyAlt': 'یک استایل بی‌ادعا',
      'col.bagsRole': 'دوشی، کراس‌بادی و تاپ‌هندل',
      'col.eyewearRole': 'فریم اوال و مستطیلی',
      'col.watchesRole': 'با حس جواهر',
      'col.headwearRole': 'یک استایل اسپرت',

      'collections.kicker': 'A.z / سلکشن',
      'collections.title': 'کالکشن‌ها',
      'collections.lead': 'یک کالکشن را انتخاب کنید<br>مدل‌های اصل، رنگ‌ها و نماهای نزدیک را ببینید',
      'collections.navLabel': 'دیدن چهار کالکشن',
      'collections.groupLabel': 'کالکشن‌های A.z',
      'collections.browseLabel': 'گشتن در سلکشن A.z',
      'collections.browseBags': 'دیدن کالکشن کیف',
      'collections.browseEyewear': 'دیدن کالکشن عینک',
      'collections.browseWatches': 'دیدن کالکشن ساعت',
      'collections.browseHeadwear': 'دیدن کالکشن کلاه',
      'collections.exploreBags': 'دیدن کالکشن کیف',
      'collections.exploreEyewear': 'دیدن کالکشن عینک',
      'collections.exploreWatches': 'دیدن کالکشن ساعت',
      'collections.exploreHeadwear': 'دیدن کالکشن کلاه',
      'collections.exploreShort': 'دیدن کالکشن',
      'collections.figures': 'نماهای نزدیک',
      'collections.figuresLead': 'مدل‌های اصل هر کالکشن را ببینید.',

      /* material study */
      'material.kicker': 'نگاه A.z',
      'material.title': 'جزئیات است که<br>تفاوت می‌سازد',
      'material.lead': 'نگاهی به فرم،<br>سطح و تناسب',
      'material.mainAlt': 'تصویری از بافت تیره و نور مجسمه‌وار',
      'material.mainCaption': 'بافت · تناسب · جزئیات',
      'material.detailAlt': 'نمای نزدیک از سطح و متریال',
      'material.detailCaption': 'یک زاویهٔ دیگر · یک نگاه تازه',

      /* timepiece journey */
      'tp.kicker': 'A.z / مطالعه‌ای در زمان',
      'tp.title': 'هنر،<br>در جزئیات.',
      'tp.region': 'نمای سه‌بعدی طرح مکانیکی A.z. با اسکرول یا انتخاب نما، لایه‌ها را باز کنید. با کشیدن موس ساعت را بچرخانید؛ کلیدهای جهت‌دار نما را می‌چرخانند و Escape آن را بازنشانی می‌کند.',
      'tp.c1n': '01 / فرم',
      'tp.c1h': 'شکوه، در هر جزئیات.',
      'tp.c1p': 'صفحهٔ سبز عمیق، قاب طلایی شیاردار.<br>بندی فلزی با پرداخت سفید و صیقلی.',
      'tp.c2n': '02 / لایه‌ها',
      'tp.c2h': 'دقت، از نزدیک.',
      'tp.c2p': 'شیشه، عقربه‌ها و صفحه از هم جدا می‌شوند؛<br>راهی برای دیدن لایه‌های زیرین.',
      'tp.c3n': '03 / درون',
      'tp.c3h': 'جهانی در حرکت.',
      'tp.c3p': 'چرخ‌دنده‌ها، محورهای جواهرنشان<br>و مارپیچ ظریف چرخ تعادل را دنبال کنید.',
      'tp.hint': 'برای ورود اسکرول کنید · برای چرخش با موس بکشید',
      'tp.phasesLabel': 'انتخاب نمای ساعت مکانیکی',
      'tp.p1': 'فرم',
      'tp.p2': 'لایه‌ها',
      'tp.p3': 'درون',
      'tp.look': 'چرخش با موس',
      'tp.continue': 'ادامه',
      'tp.note': 'طرح مکانیکی اختصاصی A.z.',
      'tp.browse': 'دیدن ساعت‌ها',
      'tp.ref': '\u06f0\u06f3 / \u0632\u0645\u0631\u062f',
      'tp.pieceName': '\u0632\u0645\u0631\u062f A.z \u0634\u0645\u0627\u0631\u0647\u0654 \u06f0\u06f1',
      'tp.pieceLine': '\u0637\u0631\u0627\u062d\u06cc \u062e\u0648\u062f\u0645\u0627\u0646\u060c \u0633\u0627\u062e\u062a\u0647\u200c\u0634\u062f\u0647 \u062f\u0631 \u0645\u0631\u0648\u0631\u06af\u0631.<br>\u0628\u0631\u0627\u06cc \u0641\u0631\u0648\u0634 \u0646\u06cc\u0633\u062a \u2014 \u0637\u0631\u062d\u06cc \u06a9\u0647 \u0645\u06cc\u200c\u062a\u0648\u0627\u0646\u06cc\u062f \u0628\u0627\u0632\u0634 \u06a9\u0646\u06cc\u062f.',
      'tp.priceValue': '\u0628\u0631\u0627\u06cc \u0641\u0631\u0648\u0634 \u0646\u06cc\u0633\u062a',
      'tp.priceNote': '\u0637\u0631\u062d \u0627\u062e\u062a\u0635\u0627\u0635\u06cc A.z',
      'tp.ask': '\u062f\u0631\u0628\u0627\u0631\u0647\u0654 \u0633\u0627\u0639\u062a \u0628\u067e\u0631\u0633\u06cc\u062f',
      'tp.saveLabel': '\u0630\u062e\u06cc\u0631\u0647\u0654 \u0627\u06cc\u0646 \u0637\u0631\u062d',
      'tp.s1': '\u0634\u06cc\u0634\u0647\u0654<br>\u0633\u0641\u0627\u06cc\u0631',
      'tp.s2': '\u0645\u06a9\u0627\u0646\u06cc\u0632\u0645<br>\u0645\u06a9\u0627\u0646\u06cc\u06a9\u06cc',
      'tp.s3': '\u0646\u0634\u0627\u0646\u06af\u0631\u0647\u0627\u06cc<br>\u0628\u0631\u062c\u0633\u062a\u0647',
      'tp.s4': '\u0628\u0646\u062f<br>\u06cc\u06a9\u067e\u0627\u0631\u0686\u0647',
      'tp.tabsLabel': '\u0627\u0637\u0644\u0627\u0639\u0627\u062a \u0633\u0627\u0639\u062a',
      'tp.tab1': '\u062c\u0632\u0626\u06cc\u0627\u062a',
      'tp.tab2': '\u0645\u0634\u062e\u0635\u0627\u062a',
      'tp.tab3': '\u0686\u06af\u0648\u0646\u0647 \u0633\u0627\u062e\u062a\u0647 \u0634\u062f',
      'tp.tab4': '\u0633\u0627\u0639\u062a\u06cc \u06a9\u0647 \u062f\u0627\u0631\u06cc\u0645',
      'tp.panel1': '\u0632\u0645\u0631\u062f A.z \u0634\u0645\u0627\u0631\u0647\u0654 \u06f0\u06f1 \u0637\u0631\u0627\u062d\u06cc \u062e\u0648\u062f\u0645\u0627\u0646 \u0627\u0633\u062a\u061b \u0627\u06cc\u0646\u062c\u0627 \u06a9\u0634\u06cc\u062f\u0647 \u0648 \u0633\u0627\u062e\u062a\u0647 \u0634\u062f\u0647\u060c \u0646\u0647 \u0639\u06a9\u0633\u0628\u0631\u062f\u0627\u0631\u06cc. \u0633\u0647 \u0646\u0645\u0627\u06cc \u0628\u0627\u0644\u0627 \u0628\u0627\u0632\u0634 \u0645\u06cc\u200c\u06a9\u0646\u0646\u062f: \u0633\u0627\u0639\u062a \u06a9\u0627\u0645\u0644\u060c \u0644\u0627\u06cc\u0647\u200c\u0647\u0627\u06cc \u062c\u062f\u0627\u0634\u062f\u0647\u060c \u0648 \u0645\u06a9\u0627\u0646\u06cc\u0632\u0645\u06cc \u06a9\u0647 \u0632\u06cc\u0631\u0634 \u0645\u06cc\u200c\u0686\u0631\u062e\u062f. \u0628\u0627 \u0645\u0648\u0633 \u0628\u06a9\u0634\u06cc\u062f \u062a\u0627 \u062d\u0631\u06a9\u062a \u0646\u0648\u0631 \u0631\u0648\u06cc \u0628\u062f\u0646\u0647 \u0631\u0627 \u0628\u0628\u06cc\u0646\u06cc\u062f.',
      'tp.k1': '\u0628\u062f\u0646\u0647',
      'tp.v1': '\u0637\u0644\u0627\u06cc \u0632\u0631\u062f\u060c \u06f4\u06f2 \u0645\u06cc\u0644\u06cc\u200c\u0645\u062a\u0631\u060c \u062a\u0627\u062c \u0635\u06cc\u0642\u0644\u06cc \u0628\u06cc\u0646 \u062f\u0648 \u067e\u062e',
      'tp.k2': '\u0635\u0641\u062d\u0647',
      'tp.v2': '\u0633\u0628\u0632 \u0632\u0645\u0631\u062f\u06cc\u060c \u06af\u06cc\u0648\u0634\u0647\u0654 \u0647\u0645\u200c\u0645\u0631\u06a9\u0632',
      'tp.k3': '\u0646\u0634\u0627\u0646\u06af\u0631\u0647\u0627',
      'tp.v3': '\u0637\u0644\u0627\u06cc \u0686\u0646\u062f\u0648\u062c\u0647\u06cc \u0628\u0631\u062c\u0633\u062a\u0647\u060c \u0647\u0631\u06a9\u062f\u0627\u0645 \u0631\u0648\u06cc \u067e\u0627\u06cc\u0647\u0654 \u0635\u06cc\u0642\u0644\u06cc',
      'tp.k4': '\u0628\u0646\u062f',
      'tp.v4': '\u067e\u0646\u062c \u0631\u062f\u06cc\u0641 \u0641\u0644\u0632 \u0633\u0641\u06cc\u062f\u060c \u0648\u0633\u0637 \u0635\u06cc\u0642\u0644\u06cc \u0648 \u0644\u0628\u0647\u200c\u0647\u0627 \u0633\u0627\u062a\u0646\u060c \u0628\u0627 \u0642\u0641\u0644 \u062a\u0627\u0634\u0648',
      'tp.k5': '\u0634\u06cc\u0634\u0647',
      'tp.v5': '\u0633\u0641\u0627\u06cc\u0631 \u062a\u062e\u062a \u0628\u0627 \u062f\u0631\u06cc\u0686\u0647\u0654 \u062a\u0627\u0631\u06cc\u062e \u0631\u0648\u06cc \u0633\u0647',
      'tp.panel3': '\u0647\u0631 \u0642\u0637\u0639\u0647\u200c\u0627\u06cc \u06a9\u0647 \u0645\u06cc\u200c\u0628\u06cc\u0646\u06cc\u062f \u0647\u0646\u062f\u0633\u0647 \u0627\u0633\u062a\u060c \u0646\u0647 \u0639\u06a9\u0633: \u0628\u062f\u0646\u0647 \u0631\u0648\u06cc \u06cc\u06a9 \u0646\u06cc\u0645\u200c\u0631\u062e \u062a\u0631\u0627\u0634\u06cc\u062f\u0647 \u0634\u062f\u0647\u060c \u0628\u0646\u062f \u062d\u0644\u0642\u0647 \u0628\u0647 \u062d\u0644\u0642\u0647 \u0631\u0648\u06cc \u06cc\u06a9 \u0645\u0646\u062d\u0646\u06cc \u0633\u0627\u062e\u062a\u0647 \u0634\u062f\u0647\u060c \u0648 \u0635\u0641\u062d\u0647 \u067e\u06cc\u06a9\u0633\u0644 \u0628\u0647 \u067e\u06cc\u06a9\u0633\u0644 \u062f\u0631\u0648\u0646 \u06cc\u06a9 \u0628\u0627\u0641\u062a \u06a9\u0634\u06cc\u062f\u0647 \u0634\u062f\u0647. \u062f\u0631 \u0645\u0631\u0648\u0631\u06af\u0631 \u0634\u0645\u0627 \u0627\u062c\u0631\u0627 \u0645\u06cc\u200c\u0634\u0648\u062f \u0628\u062f\u0648\u0646 \u0647\u06cc\u0686 \u0641\u0627\u06cc\u0644 \u0645\u062f\u0644\u06cc\u060c \u0648 \u0631\u0648\u06cc \u0627\u06cc\u0646\u062a\u0631\u0646\u062a \u06a9\u0646\u062f \u06cc\u0627 \u06af\u0648\u0634\u06cc \u062f\u0631 \u062d\u0627\u0644\u062a \u06a9\u0645\u200c\u0645\u0635\u0631\u0641 \u06a9\u0627\u0645\u0644\u0627\u064b \u06a9\u0646\u0627\u0631 \u0645\u06cc\u200c\u0631\u0648\u062f.',
      'tp.panel4': '\u0627\u06cc\u0646 \u0637\u0631\u062d \u0628\u0631\u0627\u06cc \u0641\u0631\u0648\u0634 \u0646\u06cc\u0633\u062a. \u0633\u0627\u0639\u062a\u06cc \u06a9\u0647 \u067e\u06cc\u0634\u0646\u0647\u0627\u062f \u0645\u06cc\u200c\u06a9\u0646\u06cc\u0645 \u062f\u0631 \u06a9\u0627\u062a\u0627\u0644\u0648\u06af \u0627\u0633\u062a\u060c \u0628\u0627 \u0639\u06a9\u0633\u200c\u0647\u0627\u06cc \u0648\u0627\u0642\u0639\u06cc\u060c \u0631\u0646\u06af\u200c\u0647\u0627\u06cc\u0634 \u0648 \u0641\u0631\u0648\u0634\u06af\u0627\u0647\u06cc \u06a9\u0647 \u062e\u0648\u062f\u0645\u0627\u0646 \u0627\u0632 \u0622\u0646 \u0645\u06cc\u200c\u062e\u0631\u06cc\u062f\u06cc\u0645.',

      /* advisory */
      'advisory.kicker': 'انتخاب با A.z',
      'advisory.title': 'یک سلکشن سنجیده<br>یک تصمیم شخصی',
      'advisory.lead': 'A.z کیف، عینک، ساعت و کلاه را در یک سلکشن سنجیده کنار هم می‌آورد. با کاتالوگ از نزدیک ببینید، بعد دربارهٔ مدل و رنگی که در ذهن دارید از ما بپرسید.',
      'advisory.photoAlt': 'نمای معمارانه از یک سالن آرام',
      'advisory.statement': 'مدل<br>رنگ<br>جزئیاتی که برای شما مهم است',
      'advisory.detail': 'این وب‌سایت یک کاتالوگ است. هر صفحه کمک می‌کند مدلی را بهتر بشناسید؛ قیمت روز، موجودی رنگ و شیوهٔ ادامهٔ کار در گفت‌وگوی شما با A.z تأیید می‌شود.',
      'advisory.start': 'شروع درخواست',
      'advisory.stepsLabel': 'درخواست در A.z چگونه پیش می‌رود',
      'advisory.step1Title': 'مدل را انتخاب کنید',
      'advisory.step1': 'یک کالکشن را باز کنید، عکس‌ها را مقایسه کنید و رنگی را انتخاب کنید. «دربارهٔ این مدل بپرسید» نام و رنگ آن را به یادداشت شما می‌افزاید.',
      'advisory.step2Title': 'درخواست را مرور کنید',
      'advisory.step2': 'اول یادداشت خود را همین‌جا بخوانید. بعد جیمیل در مرورگر، اپ ایمیل، کپی یا دانلود متنی را انتخاب کنید.',
      'advisory.step3Title': 'پیش از تصمیم، تأیید بگیرید',
      'advisory.step3': 'دربارهٔ قیمت روز، موجودی رنگ و گام‌های بعدی بپرسید. آماده‌کردن درخواست، سفارش ثبت نمی‌کند.',

      'adv2.kicker': 'مشاوره',
      'adv2.title': 'از انتخاب تا گفت‌وگو',
      'adv2.s1': 'انتخاب',
      'adv2.s1p': 'عکس‌های اصل محصول و رنگ‌ها را مقایسه کنید. «دربارهٔ این مدل بپرسید» مدل و رنگ انتخابی شما را به یادداشت می‌افزاید.',
      'adv2.s2': 'مرور',
      'adv2.s2p': 'درخواست خود را همین‌جا بخوانید و ویرایش کنید. بعد جیمیل، اپ ایمیل، کپی یا فایل متنی را انتخاب کنید.',
      'adv2.s3': 'تأیید',
      'adv2.s3p': 'پیش از تصمیم، دربارهٔ قیمت روز، موجودی رنگ و گام‌های بعدی از A.z بپرسید.',
      'adv2.action': 'آماده‌کردن درخواست',

      /* enquiry */
      'enq.kicker': 'A.z / درخواست‌های شخصی',
      'enq.title': 'مدل<br>رنگ<br>پرسش‌های شما',
      'enq.lead': 'با انتخابی از کاتالوگ شروع کنید یا بگویید دنبال چه هستید. یادداشت خود را در همین صفحه مرور کنید، بعد راه تماس با A.z را انتخاب کنید.',
      'enq.expectation': 'قیمت روز، موجودی رنگ و شیوهٔ ادامهٔ کار در گفت‌وگو تأیید می‌شود.',
      'enq.formTitle': 'درخواست خود را بسازید',
      'enq.collection': 'کالکشن',
      'enq.help': 'کمکم کنید انتخاب کنم',
      'enq.preferences': 'مدل، رنگ و پرسش‌ها',
      'enq.optional': '(اختیاری)',
      'enq.placeholder': 'بگویید کدام مدل یا رنگ را در نظر دارید و دوست دارید چه بدانید.',
      'enq.review': 'مرور درخواست',
      'enq.yourEnquiry': 'درخواست شما',
      'enq.edit': 'ویرایش یادداشت',
      'enq.to': 'به',
      'enq.subject': 'موضوع',
      'enq.subjectValue': 'درخواست خصوصی A.z',
      'enq.note': 'این پیش‌نویس شماست. هنوز چیزی ارسال نشده و سفارشی ثبت نشده است.',
      'enq.gmail': 'باز کردن جیمیل',
      'enq.gmailSub': 'در مرورگر مرور و ارسال کنید',
      'enq.download': 'دانلود یادداشت',
      'enq.downloadSub': 'ذخیره به‌صورت فایل متنی قابل ویرایش',
      'enq.mail': 'باز کردن اپ ایمیل',
      'enq.copy': 'کپی درخواست',
      'enq.formNote': 'یک اپ ایمیل انتخاب کنید یا یادداشت را کپی کنید. برای جیمیل و دانلود متنی، آن را همین‌جا مرور کنید. زمان ارسال را خودتان تعیین می‌کنید.',
      'enq.copied': 'درخواست شما کپی شد.',
      'enq.copyFailed': 'کپی در دسترس نیست. متن در پایین انتخاب شده است — دستی کپی کنید.',

      /* questions */
      'q.kicker': 'جزئیات عملی',
      'q.title': 'انتخاب کنید،<br>با گام بعدی روشن',
      'q.q1': 'قیمت و موجودی را چطور بپرسم؟',
      'q.a1': 'مدل و رنگ را در کاتالوگ انتخاب کنید، بعد «دربارهٔ این مدل بپرسید» را بزنید. جزئیات آن به درخواست شما افزوده می‌شود. پیش از تصمیم، در گفت‌وگو با A.z قیمت روز، موجودی رنگ و شیوهٔ ادامهٔ کار را تأیید کنید.',
      'q.q2': 'می‌توانم رنگ‌های مختلف را مقایسه کنم؟',
      'q.a2': 'بله. از گزینه‌های رنگ در کالکشن و از عکس‌های محصول برای دیدن رنگ‌های موجود استفاده کنید. می‌توانید در درخواست خود بیش از یک رنگ را نام ببرید.',
      'q.q3': 'آیا مرور درخواست، پیامی می‌فرستد یا سفارشی ثبت می‌کند؟',
      'q.a3': 'نه. مرور فقط یادداشت شما را در همین صفحه آماده می‌کند. می‌توانید ویرایشش کنید، راه تماس با A.z را انتخاب کنید و هر وقت آماده بودید خودتان بفرستید.',
      'q.q4': 'به اپ ایمیل نصب‌شده نیاز دارم؟',
      'q.a4': 'نه. درخواست را مرور کنید تا جیمیل در مرورگر باز شود یا فایل متنی دانلود شود. می‌توانید یادداشت را در سرویس ایمیل دلخواه خود هم کپی کنید. اپ ایمیل نصب‌شده فقط یکی از راه‌هاست.',

      /* catalogue */
      'cat.overline': 'A.z · سلکشن خصوصی',
      'cat.back': 'بازگشت به کالکشن',
      'cat.close': 'بستن',
      'cat.closeLabel': 'بستن کالکشن',
      'cat.browseLabel': 'گشتن در کالکشن‌ها',
      'cat.find': 'مدل خود را پیدا کنید',
      'cat.searchPlaceholder': 'برند، مدل یا رنگ',
      'cat.clear': 'پاک کردن',
      'cat.clearLabel': 'پاک کردن جست‌وجو',
      'cat.refine': 'فیلترها',
      'cat.house': 'برند',
      'cat.allHouses': 'همهٔ برندها',
      'cat.colour': 'رنگ',
      'cat.allColours': 'همهٔ رنگ‌ها',
      'cat.reset': 'حذف فیلترها',
      'cat.emptyOverline': 'سلکشن',
      'cat.emptyTitle': 'مدلی پیدا نشد',
      'cat.emptyLead': 'برند، رنگ یا عبارت دیگری را امتحان کنید.',
      'cat.emptyReset': 'بازنشانی سلکشن',
      'cat.serviceNote': 'نگاهی نزدیک‌تر، با ریتم خودتان. یک مدل را انتخاب کنید تا عکس‌ها، رنگ‌ها و راهنمایی شخصی را ببینید.',
      'cat.photosLabel': 'عکس‌های محصول',
      'cat.chooseColour': 'انتخاب رنگ',
      'cat.specs': 'جزئیات و ابعاد',
      'cat.enquire': 'دربارهٔ این مدل بپرسید',
      'cat.enquireNote': 'برای قیمت روز، موجودی و راهنمایی شخصی.',
      'cat.retailer': 'A.z خرید از اینجا را پیشنهاد می‌کند',
      'cat.viewPiece': 'دیدن مدل',
      'cat.photoUnavailable': 'عکس در دسترس نیست',
      'cat.piece': 'مدل',
      'cat.pieces': 'مدل',
      'cat.of': 'از',
      'cat.viewLarger': 'بزرگ‌نمایی',
      'cat.prev': 'قبلی',
      'cat.next': 'بعدی',
      'cat.currentColour': 'رنگ فعلی',
      'cat.colours': 'رنگ',
      'cat.coloursFor': 'رنگ‌های',
      'cat.discover': 'دیدن',
      'cat.inColour': 'در رنگ',
      'cat.theCurrentColour': 'رنگ فعلی',
      'cat.view': 'نمای',
      'cat.viewPhoto': 'دیدن عکس',
      'cat.thePiece': 'این مدل',
      'cat.theRetailer': 'این فروشگاه',
      'cat.theCollection': 'این کالکشن',
      'cat.newTab': '— در تبی تازه باز می‌شود',
      'menu.salon': 'سالن',
      'menu.close': 'بستن',
      'menu.begin': 'شروع یک درخواست خصوصی',
      'copy.done': 'درخواست کپی شد. در سرویس ایمیل دلخواهتان بچسبانید.',
      'copy.manual': 'درخواست شما در پایین است. متن را انتخاب کنید تا کپی شود.',
      'photo.prevLabel': 'عکس قبلی محصول',
      'photo.nextLabel': 'عکس بعدی محصول',
      'photo.enlargeLabel': 'باز کردن عکس کامل محصول',
      'photo.missing': 'عکس در دسترس نیست. نمای دیگری را انتخاب کنید.',
      'photo.zoom': 'بزرگ‌نمایی',
      'photo.zoomLabel': 'بزرگ‌نمایی عکس محصول',
      'photo.closeLabel': 'بستن عکس کامل محصول',
      'photo.previous': 'قبلی',
      'photo.prevFullLabel': 'عکس کامل قبلی محصول',
      'photo.nextFullLabel': 'عکس کامل بعدی محصول',

      /* detail dialog */
      'det.closeLabel': 'بستن جزئیات مدل',
      'det.reference': 'سلکشن خصوصی',
      'det.colour': 'رنگ',
      'det.service': 'راهنمایی شخصی دربارهٔ رنگ، موجودی و گام‌های بعدی.',
      'det.enquire': 'دربارهٔ این مدل بپرسید',
      'det.back': 'بازگشت به سالن',

      /* advice dialog */
      'adv.closeLabel': 'بستن اطلاعات درخواست',
      'adv.eyebrow': 'با وقت قبلی',
      'adv.title': 'یک مشاورهٔ<br>شخصی',
      'adv.lead': 'بگویید کدام مدل را در نظر دارید. می‌توانیم در انتخاب رنگ، موجودی و گام‌های بعدی کمکتان کنیم.',
      'adv.write': 'به مشاور خود بنویسید',
      'adv.brief': 'آماده‌کردن درخواست کامل',
      'adv.note': 'اپ ایمیل شما یک پیش‌نویس قابل ویرایش باز می‌کند. چیزی خودکار ارسال نمی‌شود.',

      /* footer */
      'foot.homeLabel': 'بازگشت به ورودی A.z',
      'foot.statement': 'سلکشن A.z<br>تصمیم با شماست',
      'foot.navLabel': 'منوی پانویس',

      /* drafted email */
      'mail.greeting': 'سلام A.z،',
      'mail.wants': 'برای این مورد مشاوره می‌خواهم:',
      'mail.helpChoosing': 'کمک در انتخاب یک مدل',
      'mail.considering': 'این مدل را در نظر دارم:',
      'mail.inColour': 'در رنگ',

      /* status */
      'status.selected': 'انتخاب شد.',
      'status.unavailable': 'عکس این کالکشن در دسترس نیست.'

    }
  };

  const LANGS = { en: { dir: 'ltr', name: 'English' }, fa: { dir: 'rtl', name: 'فارسی' } };
  const STORE = 'az-lang';

  function preferred() {
    const asked = new URLSearchParams(location.search).get('lang');
    if (LANGS[asked]) return asked;
    try {
      const saved = localStorage.getItem(STORE);
      if (LANGS[saved]) return saved;
    } catch (_) { /* private mode keeps no preference, which is not an error */ }
    return (navigator.languages || [navigator.language || 'en'])
      .some(tag => /^fa\b/i.test(tag || '')) ? 'fa' : 'en';
  }

  let current = preferred();

  const t = (key, lang) => {
    const table = DICT[lang || current];
    return (table && table[key] !== undefined) ? table[key] : (DICT.en[key] !== undefined ? DICT.en[key] : key);
  };

  function applyTo(root) {
    (root || document).querySelectorAll('[data-i18n]').forEach(node => {
      node.textContent = t(node.dataset.i18n);
    });
    // Only the dictionary above is ever written as markup, so that a headline
    // can keep the line break it was composed with.
    (root || document).querySelectorAll('[data-i18n-html]').forEach(node => {
      node.innerHTML = t(node.dataset.i18nHtml);
    });
    (root || document).querySelectorAll('[data-i18n-attr]').forEach(node => {
      node.dataset.i18nAttr.split(',').forEach(pair => {
        const [attr, key] = pair.split(':').map(part => part && part.trim());
        if (attr && key) node.setAttribute(attr, t(key));
      });
    });
  }

  function setLanguage(lang, options = {}) {
    if (!LANGS[lang]) return;
    current = lang;
    const root = document.documentElement;
    root.lang = lang;
    root.dir = LANGS[lang].dir;
    root.dataset.lang = lang;
    try { localStorage.setItem(STORE, lang); } catch (_) { /* nothing to persist to */ }

    document.title = t('doc.title');
    const described = document.querySelector('meta[name="description"]');
    if (described) described.content = t('doc.description');
    applyTo(document);

    const toggle = document.getElementById('languageToggle');
    if (toggle) {
      toggle.textContent = LANGS[lang === 'fa' ? 'en' : 'fa'].name;
      toggle.setAttribute('aria-label', t('lang.label'));
      toggle.setAttribute('lang', lang === 'fa' ? 'en' : 'fa');
    }
    if (!options.silent) {
      // A shared or reloaded address must retain the language the visitor chose.
      // Keep the current catalogue/watch parameters and in-page destination.
      try {
        const address = new URL(location.href);
        address.searchParams.set('lang', lang);
        history.replaceState(history.state, '', address.pathname + address.search + address.hash);
      } catch (_) { /* Embedded previews may disallow history writes. */ }
      document.dispatchEvent(new CustomEvent('az:languagechange', { detail: { lang } }));
    }
  }

  window.AZ = {
    t,
    apply: applyTo,
    get lang() { return current; },
    set: setLanguage,
    toggle: () => setLanguage(current === 'fa' ? 'en' : 'fa'),
    dir: () => LANGS[current].dir,
    /* Persian prefers its own forms for a handful of catalogue words that are
       produced in script rather than written in the page. */
    plural: count => t(count === 1 ? 'cat.piece' : 'cat.pieces'),

    /* The catalogue stays one dataset. A piece carries its Persian in an `fa`
       block beside the English, so the admin panel still edits one record and
       a piece with no translation yet simply reads in English. */
    field: (record, key) => {
      if (!record) return '';
      if (current === 'fa' && record.fa && record.fa[key]) return record.fa[key];
      return record[key] || '';
    },
    colour: variant => {
      if (!variant) return '';
      if (current === 'fa' && variant.colorFa) return variant.colorFa;
      return variant.color || '';
    },
    details: record => {
      if (!record) return {};
      if (current === 'fa' && record.fa && record.fa.details) return record.fa.details;
      return record.details || {};
    }
  };

  // Set the language before first paint so the page is never seen in the
  // wrong direction, then again on DOMContentLoaded once the nodes exist.
  document.documentElement.lang = current;
  document.documentElement.dir = LANGS[current].dir;
  document.documentElement.dataset.lang = current;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setLanguage(current, { silent: true }), { once: true });
  } else setLanguage(current, { silent: true });

  document.addEventListener('click', event => {
    const toggle = event.target.closest('#languageToggle');
    if (!toggle) return;
    event.preventDefault();
    window.AZ.toggle();
  });
})();
