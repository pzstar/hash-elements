=== Hash Elements ===
Contributors: hashthemes
Tags: elementor, hashthemes, drag and drop, page builder
Requires at least: 6.3
Tested up to: 7.1
Stable tag: 1.6.2
Requires PHP: 7.2
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Hash Elements provides additional capability with 30+ elementor blocks to build your website.

==Description==

Hash Elements is a robust plugin that extends the functionality of the Elementor page builder by introducing over 40 additional modules, each offering unique features and design options to enhance your website building experience. These modules can be seamlessly integrated into your Elementor projects, allowing you to create highly customized and visually appealing web pages.

<h3>Key Features of the Hash Element Plugin for Elementor</h3>

<ul>
<li><strong>Diverse Module Library:</strong> Hash Elements expands the Elementor module library with an extensive collection of 40+ modules, offering a wide range of design and functional possibilities.</li>
<li><strong>Versatile Design Elements:</strong> The plugin introduces new design elements and functionalities, such as sliders, carousels, gallaries, timeline, news listings and many more.</li>
<li><strong>Elementor Integration:</strong> Hash Element is exclusively designed for use with Elementor, ensuring a smooth and integrated experience for users of this popular page builder.</li>
<li><strong>Responsive Design:</strong> Hash Element ensures that the design you create retain their responsiveness when used within Elementor-designed pages. This maintains a consistent and visually appealing experience across various devices.</li>
<li><strong>Styling Options:</strong> Enjoy comprehensive styling options for each module, giving you the freedom to match the design of your modules with the overall look of your website.</li>
<li><strong>User-Friendly Interface:</strong> The plugin seamlessly integrates with Elementor's intuitive interface, making it easy for users of all skill levels to add, edit, and manage hash elements within their Elementor projects.</li>
<li><strong>Compatibility:</strong> Hash Element is built to work flawlessly with the Elementor page builder, ensuring compatibility with your existing Elementor-powered website.</li>
<li><strong>Regular Updates:</strong> Hash Elements is likely to provide regular updates to its module library, ensuring that you have access to the latest design trends and features.</li>
<li><strong>Documentation and Support:</strong> The plugin likely includes comprehensive documentation and support resources to assist you in effectively utilizing its modules.</li>
</ul>

In summary, whether you're creating a news portal, magazine site, business homepage, corporate website, or a versatile multipurpose platform, Hash Element offers the tools necessary to build a visually striking, engaging, and functional website that caters to your specific needs and objectives.

== Installation ==
The easy way to install the plugin is via WordPress.org plugin directory.

<ol>
<li>Go to WordPress Dashboard > Plugins > Add New</li>
<li>Search for "Hash Elements" and install the plugin.</li>
<li>Activate Plugin from "Plugins" menu in WordPress.</li>
</ol>

== Changelog ==
= 1.6.2 - 8 Dec, 2026 =
* Security - The Total Counter script ran on any element a page carried with the widget's type and wrote that element's count attribute as HTML, so content elsewhere on a page could run JavaScript; it now acts only on the widget's own markup and treats the count as a number - Fixed
* Security - The counter animation script read its options from a page global that page content could replace; it now takes options only from the plugin and starts each counter from the plugin's own code - Fixed
* Slider and carousel widgets now ignore invalid settings markup instead of trusting the values a page carries - Changed

= 1.6.1 - 28 Nov, 2026 =
* Security - The portfolio layout script loaded on every Elementor page, and content elsewhere on a page could start it with its own options and run JavaScript; it now loads only with the Portfolio Masonry widget and starts only from the plugin's own code - Fixed
* Security - News, Tile, Ticker, Carousel, Timeline and Blog widgets could list entries of private post types, such as WooCommerce coupons; they now only list the public post types offered in their Source option - Fixed

= 1.6.0 - 16 Nov, 2026 =
* Material Design Icons updated to 7.4.47 and loaded under the same stylesheet handle as in the other HashThemes themes and plugins, so it loads only once - Changed

= 1.5.8 - 27 Oct, 2026 =
* Elementor widget panel could keep loading on sites with many posts or tags, as the news blocks rebuilt their category and tag lists for every widget and the Portfolio Masonry block listed every post - Fixed
* Exclude Posts in the Total Portfolio Masonry block is now a search box, like the news blocks

= 1.5.7 - 11 Oct, 2026 =
* Stray "yes" text printed before Elementor page content in Square Plus Tab block - Fixed
* Undefined variable warning on linked logos in Total Logo Carousel block - Fixed
* Warning on posts without featured image in Total Portfolio Masonry block - Fixed
* Review notice could not be dismissed - Fixed
* Square Plus Tab block could loop endlessly when a tab loaded its own page - Fixed
* Sticky options are no longer listed twice when Viral Pro, Square Plus, Total Plus or Easy Elementor Addons already provides them
* Sticky column no longer wraps the column content in an extra div on Elementor 3 and above
* Warning in news, tile and carousel blocks when the featured image file is missing - Fixed
* Exclude Posts search now works for Editors and Authors and is nonce protected
* Output escaping hardened in carousel, slider, contact information and helper functions

= 1.5.6 - 30 Jul, 2026 =
* Compatibility fixes with WordPress v 7.0

= 1.5.5 - 8 Apr, 2026 =
* Security bug fixed

= 1.5.4 - 6 Dec, 2025 =
* Compatibility test with WordPress version 6.9

= 1.5.3 - 18 Nov, 2025 =
* Warning in Logo Carousel block - Fixed

= 1.5.2 - 3 Mar, 2025 =
* Escaping missing on string translation added

= 1.5.1 - 17 Feb, 2025 =
* Security bug fixed

= 1.5.0 - 7 Feb, 2025 =
* Security bug fixed

= 1.4.9 - 24 Nov, 2024 =
* Compatibility test with WordPress v6.7
* Selectize conflict with Viral Pro - fixed

= 1.4.8 - 12 Nov, 2024 =
* Security issue fixed

= 1.4.7 - 28 Aug, 2024 =
* Javascript for portiolio masonart updated

= 1.4.6 - 26 Aug, 2024 =
* Code Fornating
* Indenting added on category

= 1.4.5 - 21 Jul, 2024 =
* Compatibility test with WordPress 6.6

= 1.4.4 - 13 Jun, 2024 =
* Elementor dynamic CSS not working on Tile block - Fixed

= 1.4.3- 4 Jun, 2024 =
* CSS fixes for Elementor Container Sticky container

= 1.4.2 - 31 May, 2024 =
* CSS fixes

= 1.4.1 - 26 May, 2024 =
* Elementor Depreciated Error Fixed

= 1.4.0 - May 23, 2024 =
* Responsive issue fixed with Elementor Flex/Grid containers.

= 1.3.9 - May 22, 2024 =
* Security bug fixed

= 1.3.8 - May 20, 2024 =
* Sticky Container bug fixes

= 1.3.7 - May 19, 2024 =
* Sticky Container option added

= 1.3.6 - May 13, 2024 =
* CSS fixes

= 1.3.5 - Mar 25, 2024 =
* Title hover color added in Single News One Elementor Module

= 1.3.4 - Mar 10, 2024 =
* Security issue fixes

= 1.3.3 - Jan 02, 2024 =
* Compatibility test with latest WordPress

= 1.3.2 - Oct 10, 2023 =
* New Module 3 bug fixed

= 1.3.1 - Aug 30, 2023 =
* Ajax Select added for post selection on Elementor - Added

= 1.3.0 - May 08, 2023 =
* RTL Ready Issues - Fixed

= 1.2.9 - May 01, 2023 =
* RTL Ready - Added

= 1.2.8 - Apr 17, 2023 =
* Bug fixes in Single News One & Two

= 1.2.7 - Apr 8, 2023 =
* Compatibility test with WordPress v6.2

= 1.2.6 - Mar 1, 2023 =
* Font Icons updated to latest version

= 1.2.5 - Jan 10, 2023 =
* Deprecated: Function Elementor\Widgets_Manager::register_widget_type is deprecated since version 3.5.0!  - Fixed

= 1.2.4 - Nov 18, 2022 =
* Added Border Radius option for image
* Image width added for some magazine modules
* Post count added for some magazine modules

= 1.2.3 - Nov 07, 2022 =
* CSS fixes

= 1.2.1 - Jul 15, 2022 =
* Slider Module Width issue in responsive fixed

= 1.2.0 - May 20, 2022 =
* Post Title margin issue in Elementor New modules fixed

= 1.1.9 - Apr 5, 2022 =
* _register_controls depreciated error fixed
* Sticky Column hr error fixed

= 1.1.8 - Jan 28, 2022 =
* Compatibility issue check with the latest WordPress 5.9
* Code refinement & optmization for sticky sidebar

= 1.1.7 - Dec 12, 2021 =
* Material Design font icon updated and optimized

= 1.1.6 - Oct 24, 2021 =
* Stable Tag updated
* Elementor undefined index issue fixed

= 1.1.5 - Oct 06, 2021 =
* Minor Fixes in CSS

= 1.1.4 - Aug 12, 2021 =
* Added support for svg icons

= 1.1.3 - July 9, 2021 =
* Elastic Gallery Module issue fixed
* Odometer Module issue fixed

= 1.1.2 - June 8, 2021 =
* Sticky Column Refined

= 1.1.1 - June 7, 2021 =
* Added Sticky Column Option

= 1.1.0 - June 6, 2021 =
* Added New Title Style for News Module
* Added Column option for New Module 14

= 1.0.9 - June 5, 2021 =
* Single News One and Single News Two Module added

= 1.0.8 - May 18, 2021 =
* JS error for Elastic gallery fixed

= 1.0.7 - May 15, 2021 =
* Localization error fixed

= 1.0.6 =
* Elementor depreciated error fixed

= 1.0.5 =
* Image hover issue fixed for Viral and Viral News theme
* Elastic Gallery can be used multiple times now
* Added Option to select no of post in News Module 10
* Added Editor/Page option in tab

= 1.0.4 =
* Elementor Widget added for Total and Square Theme

= 1.0.3 =
* Issues in News Module Nine Fixed

= 1.0.2 =
* More News Modules Added

= 1.0.1 =
* Icon font issue fixed

= 1.0 =
* Release