const tabButtons = document.querySelectorAll(".tab-button");
const tabContents = document.querySelectorAll(".tab-content");
      
tabButtons.forEach(function (tabButton) {
  tabButton.addEventListener("click", function () {
    const tabName = tabButton.dataset.tab;
  
    tabButtons.forEach(function (button) {
      button.classList.remove("active");
    });
  
    tabContents.forEach(function (content) {
      content.classList.remove("active");
    });
  
    tabButton.classList.add("active");
    document.getElementById(tabName).classList.add("active");
  });
});