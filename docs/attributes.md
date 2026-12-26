
# HTML Attributes

> Last pulled: **10 December 2026**  
> Totals: **146 current non-event attribute names, 182 current attribute rows, obsolete attributes at the end

## General attributes

| Done | Attribute | Where it applies | What it does |
| --- | --- | --- | --- |
| ✓ | `accesskey` | HTML elements | Keyboard shortcut to activate or focus element |
| ✓ | `autocapitalize` | HTML elements | Recommended autocapitalization behavior (for supported input methods) |
| ✓ | `autocorrect` | HTML elements | Recommended autocorrection behavior (for supported input methods) |
| ✓ | `autofocus` | HTML elements | Automatically focus the element when the page is loaded |
| ✓ | `class` | HTML elements | Classes to which the element belongs |
| ✓ | `contenteditable` | HTML elements | Whether the element is editable |
| ✓ | `customelementregistry` | HTML elements | Whether the parser should leave the element's custom element registry null |
| ✓ | `dir` | HTML elements | The text directionality of the element |
| ✓ | `dir` | bdo | The text directionality of the element |
| ✓ | `draggable` | HTML elements | Whether the element is draggable |
| ✓ | `enterkeyhint` | HTML elements | Hint for selecting an enter key action |
| ✓ | `headingoffset` | HTML elements | Offsets heading levels for descendants |
| ✓ | `headingreset` | HTML elements | Prevents a heading offset computation from traversing beyond the element with the attribute |
| ✓ | `hidden` | HTML elements | Whether the element is relevant |
| ✓ | `id` | HTML elements | The element's ID |
| ✓ | `inert` | HTML elements | Whether the element is inert |
| ✓ | `inputmode` | HTML elements | Hint for selecting an input modality |
| ✓ | `is` | HTML elements | Creates a customized built-in element |
| ✓ | `itemid` | HTML elements | Global identifier for a microdata item |
| ✓ | `itemprop` | HTML elements | Property names of a microdata item |
| ✓ | `itemref` | HTML elements | Referenced elements |
| ✓ | `itemscope` | HTML elements | Introduces a microdata item |
| ✓ | `itemtype` | HTML elements | Item types of a microdata item |
| ✓ | `lang` | HTML elements | Language of the element |
| ✓ | `nonce` | HTML elements | Cryptographic nonce used in Content Security Policy checks [CSP] |
| ✓ | `popover` | HTML elements | Makes the element a popover element |
| ✓ | `slot` | HTML elements | The element's desired slot |
| ✓ | `spellcheck` | HTML elements | Whether the element is to have its spelling and grammar checked |
| ✓ | `style` | HTML elements | Presentational and formatting instructions |
| ✓ | `tabindex` | HTML elements | Whether the element is focusable and sequentially focusable, and the relative order of the element for the purposes of sequential focus navigation |
| ✓ | `title` | HTML elements | Advisory information for the element |
| ✓ | `title` | abbr, dfn | Full term or expansion of abbreviation |
| ✓ | `title` | input | Description of pattern (when used with pattern attribute) |
| ✓ | `title` | link | Title of the link |
| ✓ | `title` | link, style | CSS style sheet set name |
| ✓ | `translate` | HTML elements | Whether the element is to be translated when the page is localized |

## Links and metadata

| Done | Attribute | Where it applies | What it does |
| --- | --- | --- | --- |
| ✓ | `as` | link | Destination for a preload request (for rel="preload" and rel="modulepreload") |
| ✓ | `async` | script | Execute script when available, without blocking while fetching |
| ✓ | `blocking` | link, script, style | Whether the element is potentially render-blocking |
| ✓ | `charset` | meta | Character encoding declaration |
| ✓ | `color` | link | Color to use when customizing a site's icon (for rel="mask-icon") |
| ✓ | `content` | meta | Value of the element |
| ✓ | `defer` | script | Defer script execution |
| ✓ | `disabled` | link | Whether the link is disabled |
| ✓ | `href` | link | Address of the hyperlink |
| ✓ | `href` | base | Document base URL |
| ✓ | `hreflang` | a, link | Language of the linked resource |
| ✓ | `http-equiv` | meta | Pragma directive |
| ✓ | `imagesizes` | link | Image sizes for different page layouts (for rel="preload") |
| ✓ | `imagesrcset` | link | Images to use in different situations, eg, high-resolution displays, small monitors, etc (for rel="preload") |
| ✓ | `integrity` | link, script | Integrity metadata used in Subresource Integrity checks [SRI] |
| ✓ | `name` | meta | Metadata name |
| ✓ | `nomodule` | script | Prevents execution in user agents that support module scripts |
| ✓ | `rel` | link | Relationship between the document containing the hyperlink and the destination resource |
| ✓ | `sizes` | link | Sizes of the icons (for rel="icon") |
| ✓ | `target` | base | Default navigable for hyperlink navigation and form submission |
| ✓ | `type` | a, link | Hint for the type of the referenced resource |
| ✓ | `type` | script | Type of script |

## Media and embedded content

| Done | Attribute | Where it applies | What it does |
| --- | --- | --- | --- |
| ✓ | `allow` | iframe | Permissions policy to be applied to the iframe's contents |
| ✓ | `allowfullscreen` | iframe | Whether to allow the iframe's contents to use requestFullscreen() |
| ✓ | `autoplay` | audio, video | Hint that the media resource can be started automatically when the page is loaded |
| ✓ | `controls` | audio, video img, | Show user agent controls |
| ✓ | `coords` | area | Coordinates for the shape to be created in an image map |
| ✓ | `crossorigin` | audio, img, link, script, video | How the element handles crossorigin requests |
| ✓ | `data` | object | Address of the resource |
| ✓ | `decoding` | img | Decoding hint to use when processing this image for presentation |
| ✓ | `default` | track | Enable the track if no other text track is more suitable |
| ✓ | `download` | a, area | Whether to download the resource instead of navigating to it, and its filename if so |
| ✓ | `fetchpriority` | img, link, script | Sets the priority for fetches initiated by the element |
| ✓ | `href` | a, area | Address of the hyperlink |
| ✓ | `ismap` | img | Whether the image is a server-side image map |
| ✓ | `kind` | track | The type of text track |
| ✓ | `loading` | iframe, img, audio, video | Used when determining loading deferral |
| ✓ | `loop` | audio, video | Whether to loop the media resource |
| ✓ | `media` | link, meta, source, style | Applicable media |
| ✓ | `muted` | audio, video | Whether to mute the media resource by default |
| ✓ | `name` | iframe, object | Name of content navigable |
| ✓ | `name` | map | Name of image map to reference from the usemap attribute |
| ✓ | `ping` | a, area | URLs to ping |
| ✓ | `playsinline` | video | Encourage the user agent to display video content within the element's playback area |
| ✓ | `poster` | video | Poster frame to show prior to video playback |
| ✓ | `preload` | audio, video | Hints how much buffering the media resource will likely need |
| ✓ | `referrerpolicy` | a, area, iframe, img, link, script | Referrer policy for fetches initiated by the element |
| ✓ | `rel` | a, area | Relationship between the location in the document containing the hyperlink and the destination resource |
| ✓ | `sandbox` | iframe | Security rules for nested content |
| ✓ | `shape` | area | The kind of shape to be created in an image map |
| ✓ | `sizes` | img, source | Image sizes for different page layouts |
| ✓ | `srcdoc` | iframe | A document to render in the iframe |
| ✓ | `srclang` | track | Language of the text track |
| ✓ | `srcset` | img, source | Images to use in different situations, eg, high-resolution displays, small monitors, etc |
| ✓ | `target` | a, area | Navigable for hyperlink navigation |
| ✓ | `type` | embed, object, source | Type of embedded resource |
| ✓ | `usemap` | img | Name of image map to use |

## Tables

| Done | Attribute | Where it applies | What it does |
| --- | --- | --- | --- |
| ✓ | `abbr` | th | Alternative label to use for the header cell when referencing the cell in other contexts |
| ✓ | `colspan` | td, th | Number of columns that the cell is to span |
| ✓ | `headers` | td, th | The header cells for this cell |
| ✓ | `rowspan` | td, th | Number of rows that the cell is to span |
| ✓ | `scope` | th | Specifies which cells the header cell applies to |
| ✓ | `span` | col, colgroup | Number of columns spanned by the element |

## Forms

| Done | Attribute | Where it applies | What it does |
| --- | --- | --- | --- |
| ✓ | `accept` | input | Hint for expected file type in file upload controls |
| ✓ | `accept-charset` | form | Character encodings to use for form submission |
| ✓ | `action` | form | URL to use for form submission |
| ✓ | `alpha` | input | Allow the color's alpha component to be set |
| ✓ | `alt` | area, img, input | Replacement text for use when images are not available |
| ✓ | `autocomplete` | form | Default setting for autofill feature for controls in the form |
| ✓ | `autocomplete` | input, select, textarea | Hint for form autofill feature |
| ✓ | `checked` | input | Whether the control is checked |
| ✓ | `colorspace` | input | The color space of the serialized color |
| ✓ | `cols` | textarea | Visible width of the control in average character widths |
| ✓ | `command` | button | Indicates to the targeted element which action to take |
| ✓ | `commandfor` | button | Targets another element to be invoked |
| ✓ | `dirname` | input, textarea | Name of form control to use for sending the element's directionality in form submission |
| ✓ | `disabled` | button, input, optgroup, option, select, textarea, form-associated custom elements | Whether the form control is disabled |
| ✓ | `disabled` | fieldset | Whether the descendant form controls, except any inside legend, are disabled |
| ✓ | `enctype` | form | Entry list encoding type to use for form submission |
| ✓ | `for` | label | Associate the label with form control |
| ✓ | `for` | output | Specifies controls from which the output was calculated |
| ✓ | `form` | button, fieldset, input, object, output, select, textarea, form-associated custom elements | Associates the element with a form element |
| ✓ | `formaction` | button, input | URL to use for form submission |
| ✓ | `formenctype` | button, input | Entry list encoding type to use for form submission |
| ✓ | `formmethod` | button, input | Variant to use for form submission |
| ✓ | `formnovalidate` | button, input | Bypass form control validation for form submission |
| ✓ | `formtarget` | button, input | Navigable for form submission |
| ✓ | `height` | canvas, embed, iframe, img, input, object, source (in picture), video | Vertical dimension |
| ✓ | `high` | meter | Low limit of high range |
| ✓ | `label` | optgroup, option, track | User-visible label |
| ✓ | `list` | input | List of autocomplete options |
| ✓ | `low` | meter | High limit of low range |
| ✓ | `max` | input | Maximum value |
| ✓ | `max` | meter, progress | Upper bound of range |
| ✓ | `maxlength` | input, textarea | Maximum length of value |
| ✓ | `method` | form | Variant to use for form submission |
| ✓ | `min` | input | Minimum value |
| ✓ | `min` | meter | Lower bound of range |
| ✓ | `minlength` | input, textarea | Minimum length of value |
| ✓ | `multiple` | input, select | Whether to allow multiple values |
| ✓ | `name` | button, fieldset, input, output, select, textarea, form-associated custom elements | Name of the element to use for form submission and in the formelements API |
| ✓ | `name` | form | Name of form to use in the documentforms API |
| ✓ | `novalidate` | form | Bypass form control validation for form submission |
| ✓ | `optimum` | meter | Optimum value in gauge |
| ✓ | `pattern` | input | Pattern to be matched by the form control's value |
| ✓ | `placeholder` | input, textarea | User-visible label to be placed within the form control |
| ✓ | `popovertarget` | button, input | Targets a popover element to toggle, show, or hide |
| ✓ | `popovertargetaction` | button, input | Indicates whether a targeted element is to be toggled, shown, or hidden |
| ✓ | `readonly` | input, textarea | Whether to allow the value to be edited by the user |
| ✓ | `readonly` | form-associated custom elements | Affects willValidate, plus any behavior added by the custom element author |
| ✓ | `required` | input, select, textarea | Whether the control is required for form submission |
| ✓ | `rows` | textarea | Number of lines to show |
| ✓ | `selected` | option | Whether the option is selected by default |
| ✓ | `size` | input, select | Size of the control |
| ✓ | `src` | audio, embed, iframe, img, input, script, source (in video or audio), track, video | Address of the resource |
| ✓ | `step` | input | Granularity to be matched by the form control's value |
| ✓ | `switch` | input | Whether the control is a switch |
| ✓ | `target` | form | Navigable for form submission |
| ✓ | `type` | button | Type of button |
| ✓ | `type` | input | Type of form control |
| ✓ | `value` | button, option | Value to be used for form submission |
| ✓ | `value` | input | Value of the form control |
| ✓ | `value` | meter, progress | Current value of the element |
| ✓ | `width` | canvas, embed, iframe, img, input, object, source (in picture), video | Horizontal dimension |
| ✓ | `wrap` | textarea | How the value of the form control is to be wrapped for form submission |

## Interactive and advanced

| Done | Attribute | Where it applies | What it does |
| --- | --- | --- | --- |
| ✓ | `cite` | blockquote, del, ins, q | Link to the source of the quotation or more information about the edit |
| ✓ | `closedby` | dialog | Which user actions will close the dialog |
| ✓ | `datetime` | del, ins | Date and (optionally) time of the change |
| ✓ | `datetime` | time | Machine-readable value |
| ✓ | `for` | template | Updates existing content |
| ✓ | `name` | details | Name of group of mutually-exclusive details elements |
| ✓ | `name` | slot | Name of shadow tree slot |
| ✓ | `open` | details | Whether the details are visible |
| ✓ | `open` | dialog | Whether the dialog box is showing |
| ✓ | `reversed` | ol | Number the list backwards |
| ✓ | `shadowrootclonable` | template | Sets clonable on a declarative shadow root |
| ✓ | `shadowrootcustomelementregistry` | template | Enables declarative shadow roots to indicate they will use a custom element registry |
| ✓ | `shadowrootdelegatesfocus` | template | Sets delegates focus on a declarative shadow root |
| ✓ | `shadowrootmode` | template | Enables streaming declarative shadow roots |
| ✓ | `shadowrootserializable` | template | Sets serializable on a declarative shadow root |
| ✓ | `shadowrootslotassignment` | template | Sets slot assignment on a declarative shadow root |
| ✓ | `start` | ol | Starting value of the list |
| ✓ | `type` | ol | Kind of list marker |
| ✓ | `value` | data | Machine-readable value |
| ✓ | `value` | li | Ordinal value of the list item |
Source: WHATWG HTML indices
## Obsolete attributes - recognise, do not use

| Done | Group | Examples | Why obsolete / use instead |
| --- | --- | --- | --- |
|   | Legacy link and script attributes | charset, methods, rev, urn, language, event, for | Redundant or replaced by HTTP headers, rel, and DOM events |
|   | Legacy image-map and image attributes | coords/shape on a, nohref, longdesc, lowsrc, usemap on input | Use area, regular links, and modern images |
|   | Legacy object and frame attributes | archive, classid, codebase, frameborder, scrolling, and related attributes | Plugins and frame presentation were replaced by modern embedding and CSS |
|   | Legacy presentational attributes | align, bgcolor, border, cellpadding, cellspacing, hspace, vspace, valign, and related attributes | Presentation belongs in CSS |
|   | Legacy table attributes | summary, axis, datapagesize, and table presentation attributes | Use caption, th, scope, CSS, and descriptive text |
|   | Legacy data-binding attributes | datasrc, datafld, dataformatas, dropzone, contextmenu, onshow | Use script and standard DOM events |