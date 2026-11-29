<?php

/**
 * Helper Functions
 */
/** Get All Authors */
if (!function_exists('hash_elements_author_name')) {

    function hash_elements_author_name() {
        echo '<span class="he-post-author"><i class="mdi-account"></i>' . esc_html(get_the_author()) . '</span>';
    }

}

/** Get Comment Count */
if (!function_exists('hash_elements_comment_count')) {

    function hash_elements_comment_count() {
        echo '<span class="he-post-comment"><i class="mdi-comment-outline"></i>' . absint(get_comments_number()) . '</span>';
    }

}

if (!function_exists('hash_elements_post_date')) {

    function hash_elements_post_date($format = '') {

        if ($format) {
            echo '<span class="he-post-date"><i class="mdi-clock-time-four-outline"></i>' . esc_html(get_the_date($format)) . '</span>';
        } else {
            echo '<span class="he-post-date"><i class="mdi-clock-time-four-outline"></i>' . esc_html(get_the_date()) . '</span>';
        }
    }

}


if (!function_exists('hash_elements_time_ago')) {

    function hash_elements_time_ago() {
        echo '<span class="he-post-date"><i class="mdi-clock-time-four-outline"></i>' . esc_html(human_time_diff(get_the_time('U'), current_time('timestamp'))) . ' ' . esc_html__('ago', 'hash-elements') . '</span>';
    }

}

// Saved widget values aren't limited to the Source dropdown, so only its public post types are queried; anything else becomes post.
if (!function_exists('hash_elements_query_post_type')) {

    function hash_elements_query_post_type($post_type) {
        $allowed = get_post_types(['show_in_nav_menus' => true]);
        if (is_string($post_type) && isset($allowed[$post_type]) && is_post_type_viewable($post_type)) {
            return $post_type;
        }
        return 'post';
    }

}

// Custom Excerpt
if (!function_exists('hash_elements_custom_excerpt')) {

    function hash_elements_custom_excerpt($limit) {
        if ($limit) {
            $content = get_the_content();
            $content = strip_tags($content);
            $content = strip_shortcodes($content);
            $excerpt = mb_substr($content, 0, $limit);

            if (mb_strlen($content) > $limit) {
                $excerpt = $excerpt . '...';
            }

            echo esc_html($excerpt);
        }
    }

}

/** Get All Posts */
if (!function_exists('hash_elements_get_posts')) {

    function hash_elements_get_posts() {

        $post_list = get_posts(array(
            'post_type' => 'post',
            'orderby' => 'date',
            'order' => 'DESC',
            'posts_per_page' => -1,
        ));

        $posts = array();

        if (!empty($post_list) && !is_wp_error($post_list)) {
            foreach ($post_list as $post) {
                $posts[$post->ID] = $post->post_title;
            }
        }

        return $posts;
    }

}

if (!function_exists('he_get_the_primary_category')) {

    function he_get_the_primary_category($class = "he-post-categories") {
        $post_categories = hash_elements_get_post_primary_category(get_the_ID());

        if (!empty($post_categories)) {
            $category_obj = $post_categories['primary_category'];
            $category_link = get_category_link($category_obj->term_id);
            echo '<ul class="' . esc_attr($class) . '">';
            echo '<li><a class="he-primary-cat he-category-' . esc_attr($category_obj->term_id) . '" href="' . esc_url($category_link) . '">' . esc_html($category_obj->name) . '</a></li>';
            echo '</ul>';
        }
    }

}

if (!function_exists('hash_elements_get_the_category_list')) {

    function hash_elements_get_the_category_list() {
        $post_categories = hash_elements_get_post_primary_category(get_the_ID(), 'category', true);

        if (!empty($post_categories)) {
            echo '<ul class="he-post-categories">';
            $category_ids = $post_categories['all_categories'];
            foreach ($category_ids as $category_id) {
                echo '<li><a class="he-category he-category-' . esc_attr($category_id) . '" href="' . esc_url(get_category_link($category_id)) . '">' . esc_html(get_cat_name($category_id)) . '</a></li>';
            }
            echo '</ul>';
        }
    }

}

if (!function_exists('hash_elements_get_post_primary_category')) {

    function hash_elements_get_post_primary_category($post_id, $term = 'category', $return_all_categories = false) {
        $return = array();

        if (class_exists('WPSEO_Primary_Term')) {
            // Show Primary category by Yoast if it is enabled & set
            $wpseo_primary_term = new WPSEO_Primary_Term($term, $post_id);
            $primary_term = get_term($wpseo_primary_term->get_primary_term());

            if (!is_wp_error($primary_term)) {
                $return['primary_category'] = $primary_term;
            }
        }

        if (empty($return['primary_category']) || $return_all_categories) {
            $categories_list = get_the_terms($post_id, $term);

            if (empty($return['primary_category']) && !empty($categories_list)) {
                $return['primary_category'] = $categories_list[0];  //get the first category
            }

            if ($return_all_categories) {
                $return['all_categories'] = array();

                if (!empty($categories_list)) {
                    foreach ($categories_list as &$category) {
                        $return['all_categories'][] = $category->term_id;
                    }
                }
            }
        }

        return $return;
    }

}

/** Get All Categories */
if (!function_exists('hash_elements_get_categories')) {

    function hash_elements_get_categories() {
        $cats = array();

        $terms = get_categories(array(
            'hide_empty' => true
        ));

        foreach ($terms as $term) {
            $cats[$term->term_id] = $term->name;
        }

        return $cats;
    }

}

/** Get All Tags */
if (!function_exists('hash_elements_get_tags')) {

    function hash_elements_get_tags() {
        $tags = array();

        $terms = get_tags(array(
            'hide_empty' => true
        ));

        foreach ($terms as $term) {
            $tags[$term->term_id] = $term->name;
        }

        return $tags;
    }

}


function hash_elements_get_dropdown_indent_array($parent_id, $categories, $cat_ids = [], $child_count = -1) {
    // Groups terms by parent once, so thousands of tags are walked in one pass.
    $children = array();
    foreach ($categories as $cat) {
        $children[$cat->parent][] = $cat;
    }

    return hash_elements_get_dropdown_indent_options($parent_id, $children, array_flip($cat_ids), $child_count);
}

function hash_elements_get_dropdown_indent_options($parent_id, $children, $visible_ids, $child_count) {
    $options = array();

    if (empty($children[$parent_id])) {
        return $options;
    }

    $child_count++;

    foreach ($children[$parent_id] as $cat) {
        if (!isset($visible_ids[$cat->term_id])) {
            continue;
        }

        $options[] = array(
            'key' => $cat->term_id,
            'value' => str_repeat('- ', $child_count) . esc_html(ucwords(str_replace('-', ' ', $cat->name))) . ' (' . $cat->count . ')'
        );

        foreach (hash_elements_get_dropdown_indent_options($cat->term_id, $children, $visible_ids, $child_count) as $val) {
            $options[] = $val;
        }
    }

    return $options;
}
