(function(){
  var theme = 'warm';
  try{
    if(window.localStorage.getItem('mokoko-theme') === 'frost') theme = 'frost';
  }catch(error){
    console.warn('Theme preference could not be loaded.', error);
  }
  document.documentElement.dataset.theme = theme;
  var themeColor = document.getElementById('themeColorMeta');
  if(themeColor) themeColor.content = theme === 'frost' ? '#08131d' : '#140d0a';
})();
