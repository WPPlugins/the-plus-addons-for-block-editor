( function( $ ) {
	"use strict";
		$('.tpgb-social-icons').each(function() {
			$(".social-icon-tooltip",this).each(function() {
				var current = $(this),
				id = current.attr('id'),
				settings = current.data("tooltip-opt");
				
				if(settings.content != ''){
					tippy( '#'+id , {
						allowHTML : true,
						content: settings.content,
						trigger : settings.trigger,
						maxWidth : settings.MaxWidth,
						appendTo: document.querySelector('#'+id),
					});
				}
			});
		});
})(jQuery);