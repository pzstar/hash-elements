(function ($, elementor) {
    'use strict';
    var HashElements = {
        init: function () {

            var widgets = {
                'he-carousel-module-one.default': HashElements.carousel,
                'he-ticker-module.default': HashElements.ticker,
                'square-plus-slider.default': HashElements.squareSlider,
                'square-plus-elastic-gallery.default': HashElements.squareElasticGallery,
                'square-plus-tab-block.default': HashElements.squareTab,
                'square-plus-logo-carousel.default': HashElements.squareLogoCarousel,
                'total-slider.default': HashElements.totalSlider,
                'total-service-block.default': HashElements.totalServices,
                'total-portfolio-masonary.default': HashElements.totalPortfolio,
                'total-counter-block.default': HashElements.totalCounter,
                'total-testimonial-slider.default': HashElements.totalTestimonialSlider,
                'total-logo-carousel.default': HashElements.totalLogoSlider
            };
            $.each(widgets, function (widget, callback) {
                elementor.hooks.addAction('frontend/element_ready/' + widget, callback);
            });

            elementor.hooks.addAction('frontend/element_ready/column', HashElements.elementorColumn);
        },
        // data-params is untrusted markup: return a plain object or {}.
        params: function ($el) {
            try {
                var p = JSON.parse($el.attr('data-params'));
                return (p && typeof p === 'object' && !Array.isArray(p)) ? p : {};
            } catch (e) {
                return {};
            }
        },
        bool: function (v) {
            return v === true || v === 'true';
        },
        num: function (v, def) {
            v = parseInt(v, 10);
            return isNaN(v) ? def : v;
        },
        ticker: function ($scope) {
            var $element = $scope.find('.he-ticker');
            if ($element.length > 0) {
                var params = HashElements.params($element.find('.owl-carousel'));
                $element.find('.owl-carousel').owlCarousel({
                    rtl: JSON.parse(hash_element_params.is_rtl),
                    items: 1,
                    margin: 10,
                    loop: true,
                    mouseDrag: false,
                    autoplay: HashElements.bool(params.autoplay),
                    autoplayTimeout: HashElements.num(params.pause, 5) * 1000,
                    nav: true,
                    dots: false,
                    navText: ['<i class="mdi-chevron-left"></i>', '<i class="mdi-chevron-right"></i>']
                });
            }
        },
        carousel: function ($scope) {
            var $element = $scope.find('.he-carousel-block-wrap');
            if ($element.length > 0) {
                var params = HashElements.params($element);
                $element.owlCarousel({
                    rtl: JSON.parse(hash_element_params.is_rtl),
                    loop: true,
                    autoplay: HashElements.bool(params.autoplay),
                    autoplayTimeout: HashElements.num(params.pause, 5000),
                    nav: HashElements.bool(params.nav),
                    dots: HashElements.bool(params.dots),
                    navText: ['<i class="mdi-chevron-left"></i>', '<i class="mdi-chevron-right"></i>'],
                    responsive: {
                        0: {
                            items: HashElements.num(params.items_mobile, 1),
                            margin: HashElements.num(params.margin_mobile, 30),
                            stagePadding: HashElements.num(params.stagepadding_mobile, 0)
                        },
                        580: {
                            items: HashElements.num(params.items_tablet, 2),
                            margin: HashElements.num(params.margin_tablet, 30),
                            stagePadding: HashElements.num(params.stagepadding_tablet, 0)
                        },
                        860: {
                            items: HashElements.num(params.items, 3),
                            margin: HashElements.num(params.margin, 30),
                            stagePadding: HashElements.num(params.stagepadding, 0)
                        }
                    }
                })
            }
        },
        squareLogoCarousel: function ($scope) {
            var $element = $scope.find('.he-client-logo-slider');
            if ($element.length > 0) {
                var params = HashElements.params($element);
                $element.owlCarousel({
                    rtl: JSON.parse(hash_element_params.is_rtl),
                    autoplay: HashElements.bool(params.autoplay),
                    loop: true,
                    nav: false,
                    dots: HashElements.bool(params.dots),
                    autoplayTimeout: HashElements.num(params.pause, 5000),
                    responsive: {
                        0: {
                            items: HashElements.num(params.items_mobile, 1),
                            margin: HashElements.num(params.margin_mobile, 30),
                        },
                        480: {
                            items: HashElements.num(params.items_tablet, 2),
                            margin: HashElements.num(params.margin_tablet, 30),
                        },
                        768: {
                            items: HashElements.num(params.items, 3),
                            margin: HashElements.num(params.margin, 30),
                        }
                    }
                });
            }
        },
        squareTab: function ($scope) {
            var $element = $scope.find('.he-tab-wrapper');
            if ($element.length > 0) {
                $element.find('.he-tab-pane:first').show();
                $element.find('.he-tab li:first').addClass('he-active');
                $element.find('.he-tab li a').on('click', function () {
                    var tab = $(this).attr('href');
                    $(this).closest('.he-tab-wrapper').find('.he-tab li').removeClass('he-active');
                    $(this).parent('li').addClass('he-active');
                    $(this).closest('.he-tab-wrapper').find('.he-tab-pane').hide();
                    $(this).closest('.he-tab-wrapper').find(tab).show();
                    return false;
                });
            }
        },
        squareElasticGallery: function ($scope) {
            var $id = $scope.data('id');
            var $element = $scope.find('#he-elasticstack-' + $id);
            if ($element.length > 0) {
                new ElastiStack(document.getElementById('he-elasticstack-' + $id), {
                    // distDragBack: if the user stops dragging the image in a area that does not exceed [distDragBack]px for either x or y then the image goes back to the stack
                    distDragBack: 200,
                    // distDragMax: if the user drags the image in a area that exceeds [distDragMax]px for either x or y then the image moves away from the stack
                    distDragMax: 450,
                    // callback
                    onUpdateStack: function (current) {
                        return false;
                    }
                });
            }
        },
        squareSlider: function ($scope) {
            var $element = $scope.find('.he-bx-slider');
            if ($element.length > 0) {
                var params = HashElements.params($element);
                $element.owlCarousel({
                    rtl: JSON.parse(hash_element_params.is_rtl),
                    autoplay: HashElements.bool(params.autoplay),
                    items: 1,
                    loop: true,
                    nav: HashElements.bool(params.nav),
                    dots: false,
                    autoplayTimeout: HashElements.num(params.pause, 5000),
                    animateOut: 'fadeOut',
                    navText: ['<i class="mdi-chevron-left"></i>', '<i class="mdi-chevron-right"></i>']
                });
            }
        },
        totalSlider: function ($scope) {
            var $element = $scope.find('.het-bx-slider');
            if ($element.length > 0) {
                var params = HashElements.params($element);
                $element.owlCarousel({
                    rtl: JSON.parse(hash_element_params.is_rtl),
                    autoplay: HashElements.bool(params.autoplay),
                    items: 1,
                    loop: true,
                    nav: HashElements.bool(params.nav),
                    dots: HashElements.bool(params.dots),
                    autoplayTimeout: HashElements.num(params.pause, 5000),
                    animateOut: 'fadeOut',
                    navText: ['<i class="mdi-chevron-left"></i>', '<i class="mdi-chevron-right"></i>']
                });
            }
        },
        totalPortfolio: function ($scope) {
            var $element = $scope.find('.het-portfolio-container');
            var $id = $scope.data('id');

            if ($element.length > 0) {

                var active_tab = $element.find('.het-portfolio-cat-name-list').data('active');
                if ($element.find('.het-portfolio-cat-name[data-filter="' + active_tab + '"]').length == 0) {
                    var active_tab = $element.find('.het-portfolio-cat-name:first').data('filter');
                }

                $element.find('.het-portfolio-cat-name[data-filter="' + active_tab + '"]').addClass('active');

                var $container = $('.het-portfolio-posts-' + $id).imagesLoaded(function () {
                    $container.isotope({
                        itemSelector: '.het-portfolio',
                        isJQueryFiltering: false,
                        filter: active_tab
                    });

                    $(window).on('resize', function () {
                        HashGetMasonary($element, $container);
                    }).resize();

                    $container.isotope({
                        itemSelector: '.het-portfolio',
                        isJQueryFiltering: false,
                        filter: active_tab,
                    });
                });

                $element.find('.het-portfolio-cat-name-list').on('click', '.het-portfolio-cat-name', function () {
                    var filterValue = $(this).attr('data-filter');
                    $container.isotope({filter: filterValue});

                    HashGetMasonary($element, $container);

                    $container.isotope({filter: filterValue});

                    $element.find('.het-portfolio-cat-name').removeClass('active');
                    $(this).addClass('active');
                });
            }
        },
        totalLogoSlider: function ($scope) {
            var $element = $scope.find('.het-client-logo-slider');
            if ($element.length > 0) {
                var params = HashElements.params($element);
                $element.owlCarousel({
                    rtl: JSON.parse(hash_element_params.is_rtl),
                    autoplay: HashElements.bool(params.autoplay),
                    loop: true,
                    nav: false,
                    dots: HashElements.bool(params.dots),
                    autoplayTimeout: HashElements.num(params.pause, 5000),
                    navText: ['<i class="mdi-chevron-left"></i>', '<i class="mdi-chevron-right"></i>'],
                    responsive: {
                        0: {
                            items: HashElements.num(params.items_mobile, 1),
                            margin: HashElements.num(params.margin_mobile, 30),
                        },
                        480: {
                            items: HashElements.num(params.items_tablet, 2),
                            margin: HashElements.num(params.margin_tablet, 30),
                        },
                        768: {
                            items: HashElements.num(params.items, 3),
                            margin: HashElements.num(params.margin, 30),
                        }
                    }
                });
            }
        },
        totalTestimonialSlider: function ($scope) {
            var $element = $scope.find('.het-testimonial-slider');
            if ($element.length > 0) {
                var params = HashElements.params($element);
                $element.owlCarousel({
                    rtl: JSON.parse(hash_element_params.is_rtl),
                    items: 1,
                    autoplay: HashElements.bool(params.autoplay),
                    loop: true,
                    nav: HashElements.bool(params.nav),
                    dots: HashElements.bool(params.dots),
                    autoplayTimeout: HashElements.num(params.pause, 5000),
                    navText: ['<i class="mdi-chevron-left"></i>', '<i class="mdi-chevron-right"></i>']
                });
            }
        },
        totalCounter: function ($scope) {
            // hash-counter is printed by the widget; KSES strips it from post content, so forged counters are skipped.
            var $element = $scope.find('.het-counter[hash-counter]').first();
            var $odometer = $element.find('.odometer').first();
            if ($odometer.length > 0) {
                var el = $odometer[0];
                var count = parseInt($odometer.attr('data-count'), 10) || 0;
                var odometer = el.odometer;
                if (!odometer && typeof window.Odometer === 'function') {
                    odometer = new window.Odometer({el: el, value: parseInt($odometer.text(), 10) || 0});
                }
                $element.waypoint(function () {
                    if (odometer) {
                        odometer.update(count);
                    } else {
                        $odometer.text(count);
                    }
                    this.destroy();
                }, {
                    offset: '90%',
                });
            }
        },
        totalServices: function ($scope) {
            $scope.find('.het-service-excerpt h5').click(function () {
                $(this).next('.het-service-text').slideToggle();
                $(this).parents('.het-service-post').toggleClass('het-active');
            });
            $scope.find('.het-service-icon').click(function () {
                $(this).next('.het-service-excerpt').find('.het-service-text').slideToggle();
                $(this).parent('.het-service-post').toggleClass('het-active');
            });
        },
        elementorColumn: function ($scope) {
            var editMode = Boolean(elementor.isEditMode());
            var enable_sticky = false;
            var adminbarHeight = 0;
            var topSpacing = 0;
            var bottomSpacing = 0;
            if ($('body').hasClass('admin-bar')) {
                adminbarHeight = 32;
            }
            if (editMode) {
                var $sticky = $scope.find('.he-elementor-sticky-column');
                if ($sticky.length) {
                    enable_sticky = true;
                    if ($sticky.attr('data-top-spacing')) {
                        topSpacing = $sticky.attr('data-top-spacing');
                    }

                    if ($sticky.attr('data-bottom-spacing')) {
                        bottomSpacing = $sticky.attr('data-bottom-spacing');
                    }
                }
            } else {
                if ($scope.hasClass('he-elementor-sticky-column')) {
                    enable_sticky = true;
                    if ($scope.attr('data-top-spacing')) {
                        topSpacing = $scope.attr('data-top-spacing');
                    }

                    if ($scope.attr('data-bottom-spacing')) {
                        bottomSpacing = $scope.attr('data-bottom-spacing');
                    }
                }
            }

            if (enable_sticky) {
                // Elementor 3+ names the inner wrapper .elementor-widget-wrap; without it the sticky script adds a wrapper that breaks column styles.
                $scope.children('.elementor-column-wrap, .elementor-widget-wrap').addClass('theiaStickySidebar');
                $scope.css({display: 'block'});

                $scope.theiaStickySidebar({
                    additionalMarginTop: parseInt(topSpacing) + adminbarHeight,
                    additionalMarginBottom: parseInt(bottomSpacing)
                });
            }
        }
    };
    $(window).on('elementor/frontend/init', HashElements.init);

}(jQuery, window.elementorFrontend));

function HashGetMasonary($element, $container) {
    var winWidth = window.innerWidth;
    var containerWidth = $element.find('.het-portfolio-posts').width();
    var three_col_image = containerWidth / 3;

    if (winWidth > 580) {
        $container.find('.het-portfolio').each(function () {
            if (jQuery(this).hasClass('wide')) {
                jQuery(this).css({
                    height: three_col_image * 2 + 'px',
                    width: three_col_image + 'px'
                });
            } else {
                jQuery(this).css({
                    height: three_col_image + 'px',
                    width: three_col_image + 'px'
                });
            }
        });
    } else {
        $container.find('.het-portfolio').each(function () {
            jQuery(this).css({
                height: containerWidth + 'px'
            });
        });
    }
}

function HashSetMasonary($container) {
    var elems = $container.isotope('getFilteredItemElements');
    elems.forEach(function (item, index) {
        if (index == 0 || index == 4) {
            jQuery(item).addClass('wide');
        } else {
            jQuery(item).removeClass('wide');
        }
    });
}
