/**
 * Subu Tools — zh / en strings and DOM/meta apply.
 * Storage key: subu-tools-locale  values: "en" | "zh"
 */
(function (global) {
  var STORAGE_KEY = "subu-tools-locale";

  var dict = {
    en: {
      pageTitle: "Subu Tools | Base64, JWT, JSON, MD5, encodings & hashes (client-side)",
      metaDesc:
        "Subu Tools: free in-browser utilities for Base64, URL/HTML, JSON format/minify, Unix timestamps, hex, SHA, MD5, regex replace, and JWT payload decoding. All processing runs locally; data is not uploaded.",
      metaKeywords:
        "Base64 decode online,Base64 encode,URL encode,JWT decode,JWT parser,JSON formatter,JSON minify,MD5 online,SHA256,Unix timestamp,hex converter,regex replace,online tools,client-side",
      appName: "Subu Tools",
      ogTitle: "Subu Tools | Base64, JWT, JSON, MD5 online",
      ogDesc:
        "Free browser-based tools: Base64, URL, JSON, JWT, MD5, SHA, timestamps, hex, regex. Runs locally.",
      twitterTitle: "Subu Tools",
      twitterDesc: "Base64, JWT, JSON, MD5 and more — runs in your browser.",
      siteBrand: "Subu Tools",
      headline: "Base64, JWT, JSON, MD5 & common encodings — online",
      leadHtml:
        "<strong>Subu Tools</strong> is a free, all-in-one page for everyday <strong>encoding, formatting, hashes, timestamps, regex, and JWT inspection</strong>. Everything runs <strong>in your browser</strong>; your data is not sent to any server.",
      tablistAria: "Tool categories",
      tabEnc: "Encode",
      tabHtml: "Web",
      tabJson: "JSON",
      tabTime: "Time",
      tabHex: "Radix",
      tabUni: "Unicode",
      tabHash: "Hash",
      tabMore: "Regex / JWT",
      tabTxt: "Text",
      langToolbarAria: "Language",
      langEn: "EN",
      langZh: "中文",
      commonInput: "Input",
      commonOutput: "Output",
      commonCopy: "Copy result",
      commonText: "Text",
      commonResult: "Result",
      b64Title: "Base64 (UTF-8)",
      b64Ph: "Plain text or Base64…",
      btnEncode: "Encode",
      btnDecode: "Decode",
      urlTitle: "URL (component or full URL)",
      htmlTitle: "HTML entities",
      htmlPh: "Contains &lt; &amp; etc.",
      btnEscape: "Escape",
      btnUnescape: "Unescape",
      jsonTitle: "JSON",
      jsonPh: '{"a":1}',
      jsonFmt: "Format",
      jsonMin: "Minify",
      jsonOk: "Validate only",
      tsTitle: "Unix timestamp",
      tsLabelIn: "Seconds or milliseconds (digits only)",
      tsPh: "e.g. 1700000000 or 1700000000000",
      tsToLocal: "To local time",
      tsNowS: "Fill current (s)",
      tsNowMs: "Fill current (ms)",
      tsLabelOut: "Local time",
      tsLineIso: "ISO:",
      tsLineMs: "ms:",
      tsLineSec: "s:",
      dtTitle: "Date string → Unix",
      dtLabelIn: "String parseable by Date",
      dtPh: "2024-01-15T08:00:00 or ISO string",
      dtOutS: "Seconds",
      dtOutMs: "Milliseconds",
      hexTitle: "Text ↔ UTF-8 hex",
      hexChkSpaces: "Spaces between bytes",
      hexBtnToHex: "Text → hex",
      hexBtnCopyHex: "Copy hex",
      hexLabelHex: "Hex (spaces allowed)",
      hexBtnToTxt: "Hex → text",
      hexBtnCopyTxt: "Copy text",
      hxb64Title: "Hex ↔ Base64",
      hxb64Label: "Hex (for → Base64) or Base64 text (for Base64 → hex)",
      hxb64To64: "Hex → Base64",
      hxb64From64: "Base64 → hex",
      hxb64Out: "Output (Base64 or hex)",
      uniTitle: "JSON string escape",
      uniStringify: "JSON.stringify style",
      uniParse: "Parse as JSON string",
      cpTitle: "Code points",
      cpBtnList: "Build U+XXXX list",
      cpLabelOut: "Per line: char / code point / decimal",
      btnCopy: "Copy",
      hashTitle: "SHA-256 / SHA-1 (Web Crypto)",
      hashLabelIn: "Input text",
      hash256: "SHA-256 (hex)",
      hash1: "SHA-1 (hex)",
      hashMd5: "MD5 (UTF-8, hex)",
      reTitle: "Regex replace",
      reLabelSrc: "Source text",
      rePatLabel: "Pattern",
      rePatPh: "e.g. \\d+ or (foo)(bar)",
      reFlags: "Flags",
      reFlagsPh: "gimsuy",
      reDefG: "Append g if missing (global)",
      reReplLabel: "Replacement ($&, $1, $`, $' …)",
      reReplPh: "Replacement string (may be empty)",
      reRun: "Replace",
      reLabelOut: "Result",
      jwtTitle: "JWT: decode payload only",
      jwtHint: "Signature is not verified. Base64URL-decodes the middle segment and pretty-prints JSON when possible.",
      jwtLabelIn: "JWT (optional Bearer prefix)",
      jwtBtnDecode: "Decode payload",
      jwtLabelOut: "Payload",
      txtTitle: "Text batch",
      txtUp: "Uppercase",
      txtLow: "Lowercase",
      txtTrimLine: "Trim each line",
      txtNoBlank: "Remove blank lines",
      txtSort: "Sort lines",
      txtUniq: "Unique lines",
      txtCrlf: "LF → CRLF",
      txtLf: "CRLF → LF",
      txtStats: "Statistics",
      msgCopyEmpty: "Nothing to copy",
      msgCopied: "Copied to clipboard",
      msgCopyFail: "Copy failed — select and copy manually",
      msgNoClipboard: "Clipboard API not available — copy manually",
      msgEncodeFail: "Encode failed",
      msgB64Invalid: "Invalid Base64 or UTF-8 decode failed",
      msgDecodeUriFail: "decodeURIComponent failed",
      msgDecodeUriFail2: "decodeURI failed",
      msgFail: "Failed",
      msgJsonFmtOk: "Formatted",
      msgJsonMinOk: "Minified",
      msgJsonValid: "Valid JSON",
      msgJsonParseErr: "JSON parse error",
      msgJsonCheckOk: "Validation passed",
      msgJsonCheckFail: "Validation failed",
      msgTsNeedDigits: "Enter digits only (seconds or milliseconds)",
      msgTsInvalid: "Invalid time",
      msgTsDone: "Converted",
      msgDtBad: "Cannot parse date",
      msgDtSec: "Seconds",
      msgDtMs: "Milliseconds",
      msgHexDone: "Generated",
      msgHexDecoded: "Decoded",
      msgHexUtf8Fail: "UTF-8 decode failed",
      msgHexEven: "Hex length must be even",
      msgDone: "Done",
      msgB64Fail: "Base64 parse failed",
      msgUniBuilt: "Built (includes wrapping quotes)",
      msgUniNotStr: "Parsed value is not a string",
      msgUniParseFail: "JSON.parse failed",
      msgCpResult: "{{n}} code points",
      msgCryptoNo: "Web Crypto not available in this context",
      msgSha256Ok: "SHA-256 done",
      msgSha1Ok: "SHA-1 done",
      msgSha1No: "SHA-1 not available (secure context restriction)",
      msgMd5NoLib: "MD5 library not loaded — ensure md5.lib.js is reachable",
      msgMd5Ok: "MD5 done",
      msgMd5Fail: "MD5 failed",
      msgHashCalcFail: "Computation failed",
      msgTxtDone: "Done",
      msgTxtFail: "Failed",
      msgTxtStatsOk: "Statistics done",
      txtStatChars: "Characters (incl. newlines):",
      txtStatBytes: "UTF-8 bytes:",
      txtStatLines: "Lines:",
      txtStatNonEmpty: "Non-empty lines:",
      msgJwtNeedTwo: "Need at least header.payload (standard JWT)",
      msgJwtB64Fail: "Payload Base64URL decode failed",
      msgJwtJsonOk: "Parsed as JSON",
      msgJwtRaw: "Payload is not JSON; showing raw decoded text",
      msgReNeedPat: "Enter a regular expression",
      msgReInvalid: "Invalid regular expression",
      msgReReplaceErr: "Replace error (invalid replacement pattern?)",
      schemaName: "Subu Tools",
      schemaAlt: "Subu Toolbox",
      schemaDesc:
        "Online Base64, URL/HTML entities, JSON, Unix timestamps, hex, Unicode, SHA, MD5, regex replace, and JWT payload decode — runs in the browser.",
      schemaFeat1: "Base64 UTF-8",
      schemaFeat2: "URL encode/decode",
      schemaFeat3: "JSON format/minify",
      schemaFeat4: "JWT payload decode only",
      schemaFeat5: "MD5 and SHA hashes",
      schemaFeat6: "Unix timestamp conversion",
      schemaFeat7: "Regex find/replace",
      footerIndex: "Static site index"
    },
    zh: {
      pageTitle: "速编在线工具｜Base64、JWT、JSON、MD5 编解码与哈希（纯前端本地）",
      metaDesc:
        "速编在线工具：面向开发者与办公场景的免费网页小工具集。支持 Base64、URL/HTML、JSON 格式化、Unix 时间戳、十六进制、SHA、MD5、正则替换、JWT Payload 解码等，全部在浏览器本地完成，数据不上传服务器。",
      metaKeywords:
        "Base64在线解码,Base64编码,URL编码,JWT解码,JWT解析,JSON格式化,JSON压缩,MD5在线,SHA256在线,时间戳转换,Unix时间戳,十六进制转换,正则替换,在线工具,纯前端",
      appName: "速编在线工具",
      ogTitle: "速编在线工具｜Base64、JWT、JSON、MD5 在线编解码与哈希",
      ogDesc: "免费在线小工具集：Base64、URL、JSON、JWT、MD5、SHA、时间戳、十六进制、正则等，纯浏览器本地计算。",
      twitterTitle: "速编在线工具",
      twitterDesc: "Base64、JWT、JSON、MD5 等在线工具，纯前端本地计算。",
      siteBrand: "速编在线工具",
      headline: "在线 Base64、JWT、JSON、MD5 与常用编码转换",
      leadHtml:
        "「速编在线工具」是一站式的<strong>免费在线小工具</strong>页面：把日常开发、联调、文档处理里常见的<strong>编解码、格式化、哈希、时间戳、正则与 JWT 查看</strong>集中在一页完成。所有运算都在<strong>你的浏览器本地</strong>执行，数据不上传服务器，适合对隐私有要求的场景。",
      tablistAria: "工具分类",
      tabEnc: "编码",
      tabHtml: "网页",
      tabJson: "JSON",
      tabTime: "时间",
      tabHex: "进制",
      tabUni: "Unicode",
      tabHash: "哈希",
      tabMore: "正则 / JWT",
      tabTxt: "文本",
      langToolbarAria: "语言",
      langEn: "EN",
      langZh: "中文",
      commonInput: "输入",
      commonOutput: "输出",
      commonCopy: "复制结果",
      commonText: "文本",
      commonResult: "结果",
      b64Title: "Base64（UTF-8）",
      b64Ph: "文本或 Base64…",
      btnEncode: "编码",
      btnDecode: "解码",
      urlTitle: "URL 组件 / 整段 URL",
      htmlTitle: "HTML 实体",
      htmlPh: "含 &lt; &amp; 等",
      btnEscape: "转义",
      btnUnescape: "反转义",
      jsonTitle: "JSON",
      jsonPh: '{"a":1}',
      jsonFmt: "格式化",
      jsonMin: "压缩",
      jsonOk: "仅校验",
      tsTitle: "Unix 时间戳",
      tsLabelIn: "秒或毫秒（纯数字）",
      tsPh: "例如 1700000000 或 1700000000000",
      tsToLocal: "转为本地时间",
      tsNowS: "填入当前秒",
      tsNowMs: "填入当前毫秒",
      tsLabelOut: "本地时间",
      tsLineIso: "ISO:",
      tsLineMs: "毫秒:",
      tsLineSec: "秒:",
      dtTitle: "时间字符串 → Unix",
      dtLabelIn: "可被 Date 解析的字符串",
      dtPh: "2024-01-15T08:00:00 或 ISO 字符串",
      dtOutS: "输出秒",
      dtOutMs: "输出毫秒",
      hexTitle: "文本 ↔ UTF-8 Hex",
      hexChkSpaces: "字节间空格",
      hexBtnToHex: "文本 → Hex",
      hexBtnCopyHex: "复制 Hex",
      hexLabelHex: "Hex（可含空格）",
      hexBtnToTxt: "Hex → 文本",
      hexBtnCopyTxt: "复制文本",
      hxb64Title: "Hex ↔ Base64",
      hxb64Label: "Hex（「→ Base64」）或 Base64 文本（「Base64 → Hex」）",
      hxb64To64: "Hex → Base64",
      hxb64From64: "Base64 → Hex",
      hxb64Out: "Base64 / Hex 输出",
      uniTitle: "JSON 字符串转义",
      uniStringify: "JSON.stringify 风格",
      uniParse: "按 JSON 字符串解析",
      cpTitle: "码点列表",
      cpBtnList: "生成 U+XXXX 列表",
      cpLabelOut: "每行：字符 / 码点 / 十进制",
      btnCopy: "复制",
      hashTitle: "SHA-256 / SHA-1（Web Crypto）",
      hashLabelIn: "输入文本",
      hash256: "SHA-256（hex）",
      hash1: "SHA-1（hex）",
      hashMd5: "MD5（UTF-8，hex）",
      reTitle: "正则替换",
      reLabelSrc: "原文本",
      rePatLabel: "正则表达式",
      rePatPh: "例如 \\d+ 或 (foo)(bar)",
      reFlags: "标志位",
      reFlagsPh: "gimsuy",
      reDefG: "默认加 g（全局）",
      reReplLabel: "替换为（支持 $&、$1、$`、$' 等替换占位）",
      reReplPh: "替换字符串，可为空",
      reRun: "执行替换",
      reLabelOut: "结果",
      jwtTitle: "JWT：仅解码 Payload",
      jwtHint: "不校验签名；仅 Base64URL 解码中间段并尝试格式化为 JSON。",
      jwtLabelIn: "JWT 字符串（可含 Bearer 前缀）",
      jwtBtnDecode: "解码 Payload",
      jwtLabelOut: "Payload",
      txtTitle: "文本批处理",
      txtUp: "全大写",
      txtLow: "全小写",
      txtTrimLine: "各行 trim",
      txtNoBlank: "删空行",
      txtSort: "行排序",
      txtUniq: "行去重",
      txtCrlf: "LF → CRLF",
      txtLf: "CRLF → LF",
      txtStats: "统计",
      msgCopyEmpty: "没有可复制内容",
      msgCopied: "已复制到剪贴板",
      msgCopyFail: "复制失败，请手动选择复制",
      msgNoClipboard: "浏览器不支持剪贴板 API，请手动复制",
      msgEncodeFail: "编码失败",
      msgB64Invalid: "无效的 Base64 或 UTF-8 解码失败",
      msgDecodeUriFail: "decodeURIComponent 失败",
      msgDecodeUriFail2: "decodeURI 失败",
      msgFail: "失败",
      msgJsonFmtOk: "格式化成功",
      msgJsonMinOk: "已压缩",
      msgJsonValid: "语法正确",
      msgJsonParseErr: "JSON 解析失败",
      msgJsonCheckOk: "校验通过",
      msgJsonCheckFail: "校验失败",
      msgTsNeedDigits: "请输入纯数字时间戳（秒或毫秒）",
      msgTsInvalid: "无效时间",
      msgTsDone: "已转换",
      msgDtBad: "无法解析日期",
      msgDtSec: "秒",
      msgDtMs: "毫秒",
      msgHexDone: "已生成",
      msgHexDecoded: "已解码",
      msgHexUtf8Fail: "UTF-8 解码失败",
      msgHexEven: "Hex 长度须为偶数",
      msgDone: "完成",
      msgB64Fail: "Base64 解析失败",
      msgUniBuilt: "已生成（含首尾引号）",
      msgUniNotStr: "解析结果不是字符串",
      msgUniParseFail: "JSON.parse 失败",
      msgCpResult: "共 {{n}} 个码点",
      msgCryptoNo: "当前环境不支持 Web Crypto",
      msgSha256Ok: "SHA-256 完成",
      msgSha1Ok: "SHA-1 完成",
      msgSha1No: "SHA-1 不可用（部分安全上下文限制）",
      msgMd5NoLib: "MD5 库未加载，请确认同目录下 md5.lib.js 可访问",
      msgMd5Ok: "MD5 完成",
      msgMd5Fail: "MD5 失败",
      msgHashCalcFail: "计算失败",
      msgTxtDone: "完成",
      msgTxtFail: "失败",
      msgTxtStatsOk: "统计完成",
      txtStatChars: "字符数（含换行）:",
      txtStatBytes: "UTF-8 字节数:",
      txtStatLines: "行数:",
      txtStatNonEmpty: "非空行:",
      msgJwtNeedTwo: "至少需要 header.payload 两段（标准 JWT）",
      msgJwtB64Fail: "Payload 段 Base64URL 解码失败",
      msgJwtJsonOk: "已解析为 JSON",
      msgJwtRaw: "Payload 非 JSON，已输出原始解码文本",
      msgReNeedPat: "请填写正则表达式",
      msgReInvalid: "正则无效",
      msgReReplaceErr: "替换过程出错（例如非法替换模式）",
      schemaName: "速编在线工具",
      schemaAlt: "速编工具箱",
      schemaDesc:
        "在线 Base64、URL/HTML 实体、JSON、Unix 时间戳、十六进制、Unicode、SHA、MD5、正则替换与 JWT Payload 解码等工具，纯浏览器本地运行。",
      schemaFeat1: "Base64 编解码 UTF-8",
      schemaFeat2: "URL 编码与解码",
      schemaFeat3: "JSON 格式化与压缩",
      schemaFeat4: "JWT Payload 仅解码",
      schemaFeat5: "MD5 与 SHA 哈希",
      schemaFeat6: "Unix 时间戳转换",
      schemaFeat7: "正则查找替换",
      footerIndex: "返回索引"
    }
  };

  var locale = "en";

  function detectInitial() {
    try {
      var s = localStorage.getItem(STORAGE_KEY);
      if (s === "zh" || s === "en") return s;
    } catch (e) {}
    var nav = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    if (nav.indexOf("zh") === 0) return "zh";
    return "en";
  }

  function t(k) {
    var pack = dict[locale] || dict.en;
    return pack[k] !== undefined ? pack[k] : dict.en[k] !== undefined ? dict.en[k] : k;
  }

  function buildSchemaJson() {
    return JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: t("schemaName"),
        alternateName: t("schemaAlt"),
        description: t("schemaDesc"),
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        offers: { "@type": "Offer", price: "0", priceCurrency: locale === "zh" ? "CNY" : "USD" },
        featureList: [
          t("schemaFeat1"),
          t("schemaFeat2"),
          t("schemaFeat3"),
          t("schemaFeat4"),
          t("schemaFeat5"),
          t("schemaFeat6"),
          t("schemaFeat7")
        ],
        inLanguage: locale === "zh" ? "zh-CN" : "en"
      },
      null,
      2
    );
  }

  function setMetaById(id, attr, value) {
    var el = document.getElementById(id);
    if (!el) return;
    if (attr === "text") el.textContent = value;
    else el.setAttribute(attr, value);
  }

  function apply() {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    document.title = t("pageTitle");

    setMetaById("meta-desc", "content", t("metaDesc"));
    setMetaById("meta-keywords", "content", t("metaKeywords"));
    setMetaById("meta-appname", "content", t("appName"));
    setMetaById("og-title", "content", t("ogTitle"));
    setMetaById("og-desc", "content", t("ogDesc"));
    setMetaById("og-locale", "content", locale === "zh" ? "zh_CN" : "en_US");
    setMetaById("tw-title", "content", t("twitterTitle"));
    setMetaById("tw-desc", "content", t("twitterDesc"));

    var schemaEl = document.getElementById("schema-ld");
    if (schemaEl) schemaEl.textContent = buildSchemaJson();

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (!k) return;
      el.textContent = t(k);
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      if (!k) return;
      el.innerHTML = t(k);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-placeholder");
      if (!k) return;
      el.setAttribute("placeholder", t(k));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (!k) return;
      el.setAttribute("aria-label", t(k));
    });

    document.querySelectorAll(".msg").forEach(function (m) {
      m.textContent = "";
      m.className = "msg";
    });

    var btnEn = document.getElementById("lang-en");
    var btnZh = document.getElementById("lang-zh");
    if (btnEn && btnZh) {
      var isEn = locale === "en";
      btnEn.setAttribute("aria-pressed", isEn ? "true" : "false");
      btnZh.setAttribute("aria-pressed", !isEn ? "true" : "false");
      btnEn.classList.toggle("lang-active", isEn);
      btnZh.classList.toggle("lang-active", !isEn);
    }
  }

  function setLocale(next) {
    if (next !== "zh" && next !== "en") return;
    locale = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {}
    apply();
  }

  function getLocale() {
    return locale;
  }

  locale = detectInitial();

  global.SubuToolsLocale = {
    t: t,
    apply: apply,
    setLocale: setLocale,
    getLocale: getLocale,
    detectInitial: detectInitial
  };
})(typeof window !== "undefined" ? window : this);
