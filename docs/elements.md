# HTML Elements

> Last pulled: **10 December 2026**  
> Totals: **108 current elements, 29 obsolete elements**

All HTML elements can use global attributes The table below lists only element-specific attributes, a blank cell means there are none

## Document structure

| Done | Element | What it does | Available attributes |
| --- | --- | --- | --- |
| ✓ | `html` | Root element |  |
| ✓ | `head` | Container for document metadata |  |
| ✓ | `title` | Document title |  |
| ✓ | `body` | Document body | onafterprint, onbeforeprint, onbeforeunload, onhashchange, onlanguagechange, onmessage, onmessageerror, onoffline, ononline, onpageswap, onpagehide, onpagereveal, onpageshow, onpopstate, onrejectionhandled, onstorage, onunhandledrejection, onunload |
| ✓ | `header` | Introductory or navigational aids for a page or section |  |
| ✓ | `nav` | Section with navigational links |  |
| ✓ | `main` | Container for the dominant contents of the document |  |
| ✓ | `footer` | Footer for a page or section |  |
| ✓ | `section` | Generic document or application section |  |
| ✓ | `article` | Self-contained syndicatable or reusable composition |  |
| ✓ | `aside` | Sidebar for tangentially related content |  |
| ✓ | `address` | Contact information for a page or article element |  |
| ✓ | `search` | Container for search controls |  |
| ✓ | `hgroup` | Heading container |  |
| ✓ | `h1` | Heading level 1 |  |
| ✓ | `h2` | Heading level 2 |  |
| ✓ | `h3` | Heading level 3 |  |
| ✓ | `h4` | Heading level 4 |  |
| ✓ | `h5` | Heading level 5 |  |
| ✓ | `h6` | Heading level 6 |  |

## Text and lists

| Done | Element | What it does | Available attributes |
| --- | --- | --- | --- |
| ✓ | `p` | Paragraph |  |
| ✓ | `div` | Generic flow container, or container for name-value groups in dl elements |  |
| ✓ | `span` | Generic phrasing container |  |
| ✓ | `br` | Line break, eg in poem or postal address |  |
| ✓ | `wbr` | Line breaking opportunity |  |
| ✓ | `hr` | Thematic break |  |
| ✓ | `strong` | Importance |  |
| ✓ | `em` | Stress emphasis |  |
| ✓ | `b` | Keywords |  |
| ✓ | `i` | Alternate voice |  |
| ✓ | `u` | Unarticulated annotation |  |
| ✓ | `s` | Inaccurate text |  |
| ✓ | `small` | Side comment |  |
| ✓ | `mark` | Highlight |  |
| ✓ | `blockquote` | A section quoted from another source | cite |
| ✓ | `q` | Quotation | cite |
| ✓ | `cite` | Title of a work |  |
| ✓ | `abbr` | Abbreviation |  |
| ✓ | `dfn` | Defining instance |  |
| ✓ | `time` | Machine-readable equivalent of date- or time-related data | datetime |
| ✓ | `data` | Machine-readable equivalent | value |
| ✓ | `del` | A removal from the document | cite, datetime |
| ✓ | `ins` | An addition to the document | cite, datetime |
| ✓ | `code` | Computer code |  |
| ✓ | `pre` | Block of preformatted text |  |
| ✓ | `kbd` | User input |  |
| ✓ | `samp` | Computer output |  |
| ✓ | `var` | Variable |  |
| ✓ | `sub` | Subscript |  |
| ✓ | `sup` | Superscript |  |
| ✓ | `bdi` | Text directionality isolation |  |
| ✓ | `bdo` | Text directionality formatting |  |
| ✓ | `ruby` | Ruby annotation(s) |  |
| ✓ | `rt` | Ruby annotation text |  |
| ✓ | `rp` | Parenthesis for ruby annotation text |  |
| ✓ | `ul` | List |  |
| ✓ | `ol` | Ordered list | reversed, start, type |
| ✓ | `li` | List item | value* |
| ✓ | `menu` | Menu of commands |  |
| ✓ | `dl` | Association list consisting of zero or more name-value groups |  |
| ✓ | `dt` | Legend for corresponding dd element(s) |  |
| ✓ | `dd` | Content for corresponding dt element(s) |  |
| ✓ | `figure` | Figure with optional caption |  |
| ✓ | `figcaption` | Caption for figure |  |

## Media and embedded content

| Done | Element | What it does | Available attributes |
| --- | --- | --- | --- |
| ✓ | `a` | Hyperlink | href, target, download, ping, rel, hreflang, type, referrerpolicy |
| ✓ | `img` | Image | alt, src, srcset, sizes, crossorigin, usemap, ismap, controls, width, height, referrerpolicy, decoding, loading, fetchpriority |
| ✓ | `picture` | Image |  |
| ✓ | `source` | Image source for img or media source for video or audio | type, media, src, srcset, sizes, width, height |
| ✓ | `audio` | Audio player | src, crossorigin, preload, autoplay, loading, loop, muted, controls |
| ✓ | `video` | Video player | src, crossorigin, poster, preload, autoplay, playsinline, loading, loop, muted, controls, width, height |
| ✓ | `track` | Timed text track | default, kind, label, src, srclang |
| ✓ | `iframe` | Child navigable | src, srcdoc, name, sandbox, allow, allowfullscreen, width, height, referrerpolicy, loading |
| ✓ | `embed` | Plugin | src, type, width, height, any* |
| ✓ | `object` | Image, child navigable, or plugin | data, type, name, form, width, height |
| ✓ | `canvas` | Scriptable bitmap canvas | width, height |
| ✓ | `map` | Image map | name |
| ✓ | `area` | Hyperlink or dead area on an image map | alt, coords, shape, href, target, download, ping, rel, referrerpolicy |

## Tables

| Done | Element | What it does | Available attributes |
| --- | --- | --- | --- |
| ✓ | `table` | Table |  |
| ✓ | `caption` | Table caption |  |
| ✓ | `colgroup` | Group of columns in a table | span |
| ✓ | `col` | Table column | span |
| ✓ | `thead` | Group of heading rows in a table |  |
| ✓ | `tbody` | Group of rows in a table |  |
| ✓ | `tfoot` | Group of footer rows in a table |  |
| ✓ | `tr` | Table row |  |
| ✓ | `th` | Table header cell | colspan, rowspan, headers, scope, abbr |
| ✓ | `td` | Table cell | colspan, rowspan, headers |

## Forms

| Done | Element | What it does | Available attributes |
| --- | --- | --- | --- |
| ✓ | `form` | User-submittable form | accept-charset, action, autocomplete, enctype, method, name, novalidate, rel, target |
| ✓ | `label` | Caption for a form control | for |
| ✓ | `input` | Form control | accept, alpha, alt, autocomplete, checked, colorspace, dirname, disabled, form, formaction, formenctype, formmethod, formnovalidate, formtarget, height, list, max, maxlength, min, minlength, multiple, name, pattern, placeholder, popovertarget, popovertargetaction, readonly, required, size, src, step, switch, type, value, width |
| ✓ | `textarea` | Multiline text controls | autocomplete, cols, dirname, disabled, form, maxlength, minlength, name, placeholder, readonly, required, rows, wrap |
| ✓ | `button` | Button control | command, commandfor, disabled, form, formaction, formenctype, formmethod, formnovalidate, formtarget, name, popovertarget, popovertargetaction, type, value |
| ✓ | `select` | List box control | autocomplete, disabled, form, multiple, name, required, size |
| ✓ | `option` | Option in a list box or combo box control | disabled, label, selected, value |
| ✓ | `optgroup` | Group of options in a list box | disabled, label |
| ✓ | `datalist` | Container for options for combo box control |  |
| ✓ | `fieldset` | Group of form controls | disabled, form, name |
| ✓ | `legend` | Caption for fieldset |  |
| ✓ | `output` | Calculated output value | for, form, name |
| ✓ | `progress` | Progress bar | value, max |
| ✓ | `meter` | Gauge | value, min, max, low, high, optimum |

## Metadata, scripts, and components

| Done | Element | What it does | Available attributes |
| --- | --- | --- | --- |
| ✓ | `meta` | Stores machine-readable information about the page, such as its character encoding, viewport settings, or search description | name, http-equiv, content, charset, media |
| ✓ | `link` | Link metadata | href, crossorigin, rel, as, media, hreflang, type, sizes, imagesrcset, imagesizes, referrerpolicy, integrity, blocking, color, disabled, fetchpriority |
| ✓ | `base` | Base URL and default target navigable for hyperlinks and forms | href, target |
| ✓ | `style` | Embedded styling information | media, blocking |
| ✓ | `script` | Embedded script | src, type, nomodule, async, defer, crossorigin, integrity, referrerpolicy, blocking, fetchpriority |
| ✓ | `noscript` | Fallback content for script |  |
| ✓ | `details` | Disclosure control for hiding details | name, open |
| ✓ | `summary` | Caption for details |  |
| ✓ | `dialog` | Dialog box or window | open |
| ✓ | `template` | Template | for, shadowrootmode, shadowrootdelegatesfocus, shadowrootserializable, shadowrootslotassignment, shadowrootclonable, shadowrootcustomelementregistry |
| ✓ | `slot` | Shadow tree slot | name |
| ✓ | `selectedcontent` | Mirrors content from an option |  |

## Obsolete - recognise, do not use

| Done | Element(s) | Why obsolete |
| --- | --- | --- |
|  | `applet` | Replaced by modern browser APIs |
|  | `bgsound` | Replaced by modern browser APIs |
|  | `keygen` | Replaced by modern browser APIs |
|  | `acronym` | Use `abbr`, `ul`, and `form`/`input` |
|  | `dir` | Use `abbr`, `ul`, and `form`/`input` |
|  | `isindex` | Use `abbr`, `ul`, and `form`/`input` |
|  | `frame` | Replaced by normal layouts and CSS |
|  | `frameset` | Replaced by normal layouts and CSS |
|  | `noframes` | Replaced by normal layouts and CSS |
|  | `listing` | Use `pre`, `code`, and semantic text elements |
|  | `xmp` | Use `pre`, `code`, and semantic text elements |
|  | `plaintext` | Use `pre`, `code`, and semantic text elements |
|  | `tt` | Use `pre`, `code`, and semantic text elements |
|  | `rb` | Replaced by modern ruby markup, `del`, or `s` |
|  | `rtc` | Replaced by modern ruby markup, `del`, or `s` |
|  | `strike` | Replaced by modern ruby markup, `del`, or `s` |
|  | `basefont` | Presentational, use CSS |
|  | `big` | Presentational, use CSS |
|  | `blink` | Presentational, use CSS |
|  | `center` | Presentational, use CSS |
|  | `font` | Presentational, use CSS |
|  | `marquee` | Presentational, use CSS |
|  | `multicol` | Presentational, use CSS |
|  | `nobr` | Presentational, use CSS |
|  | `spacer` | Presentational, use CSS |
|  | `menuitem` | Replaced by standard DOM and embedding features |
|  | `nextid` | Replaced by standard DOM and embedding features |
|  | `noembed` | Replaced by standard DOM and embedding features |
|  | `param` | Replaced by standard DOM and embedding features |