(function(document,$){var $cache={};function generate_cache(){$cache.document=$(document);$cache.first_payment_date=$('.first-payment-date');$cache.subscription_details=$('.woocommerce-subscriptions-product-details');$cache.is_variable_subscription=0<$('.product-type-variable-subscription').length}
function attach_events(){if($cache.is_variable_subscription){$cache.document.on('found_variation',update_variation_elements);$cache.document.on('reset_data',clear_variation_elements)}}
function update_variation_elements(event,variation_data){var details=variation_data.subscription_details_html||'';var has_details=''!==details;$cache.first_payment_date.html(variation_data.first_payment_html);$cache.subscription_details.html(details).toggle(has_details);tighten_variation_price_spacing(has_details)}
function clear_variation_elements(){$cache.first_payment_date.html('');$cache.subscription_details.empty().hide();tighten_variation_price_spacing(!1)}
function tighten_variation_price_spacing(tighten){$cache.subscription_details.closest('.single_variation_wrap').toggleClass('wcsatt-variation-has-details',tighten)}
function init(){generate_cache();attach_events()}
$(init)})(document,jQuery)