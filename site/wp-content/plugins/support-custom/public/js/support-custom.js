jQuery( document ).ready( function( j ) {
	/* 	
	*	Instead of using $('selector'), use j('selector'). This should
	*	help cut down on the number of times there is a conflict with
	*	another script.
	*/
	  // Check if the screen width is 768px or less (commonly used breakpoint for mobile)
	  console.log("wait");
	  if (window.matchMedia("(max-width: 768px)").matches) {
		  console.log("mobile");
		jQuery('#main-header .logo_container img').attr('src', '/wp-content/uploads/2025/07/logo-all-green.png');
	  }
} );