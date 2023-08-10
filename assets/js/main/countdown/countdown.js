"use strict";

var allCount = document.querySelectorAll('.tp-countdown');
if(allCount){
	allCount.forEach( el => {
		var style = el.dataset.style;
		var blockId = el.dataset.id;

		if (style && style === 'style-1') {
			WidgetCountDownHandler(blockId);
		}
	});
}


/*Style 1*/
function WidgetCountDownHandler(blockId) {

	var selector = document.querySelectorAll('.' + blockId + '.tp-countdown');
	if (selector) {
		theplus_countdown();
		selector.forEach( element => {
			element.addEventListener('change', function() {
				theplus_countdown();
			});
		});           
		function theplus_countdown() {
			selector.forEach( element => {
				var counterEl = element.querySelector('.tpgb-countdown-counter');
				if(counterEl){
					var attrthis = element,
						timer1 = counterEl.dataset.time,
						offset_timer = attrthis.dataset.offset,
						text_days = attrthis.dataset.day,
						text_hours = attrthis.dataset.hour,
						text_minutes = attrthis.dataset.min,
						text_seconds = attrthis.dataset.sec;
						
						if(timer1 && timer1 != '') {
							jQuery(attrthis).downCount({
								date: timer1,
								offset: offset_timer,
								text_day:text_days,
								text_hour:text_hours,
								text_minute:text_minutes,
								text_second:text_seconds,
							}, function () {
								countdownExpiry(blockId);
							});
						}
				}
			});
		}
	}
};
/*Style 1*/
/*counter Expired*/
function countdownExpiry(blockId) {
	var blockData = document.querySelector('.' + blockId);
	if(blockData){
		var expiry = blockData.dataset.expiry;

		if (expiry && expiry === 'showmsg') {
			window.location.reload();
		}
	
		if (expiry && expiry === 'redirect') {
			var url = blockData.dataset.redirect;
			var decodedUrl = decodeURIComponent(url);
			window.location.href = decodedUrl;
		}
	}
}
/*counter Expired*/