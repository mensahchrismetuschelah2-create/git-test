
const pages = document.querySelectorAll(".page");

let currentPage = 0;


function initializeBook() {
    pages.forEach((page, index) => {
        page.style.zIndex = pages.length - index;
    });
}


function nextPage() {

    if (currentPage < pages.length) {

        pages[currentPage].classList.add("turned");

        pages[currentPage].style.zIndex = currentPage + 1;

        currentPage++;
    }
}


function prevPage() {

    if (currentPage > 0) {

        currentPage--;

        pages[currentPage].classList.remove("turned");

        pages[currentPage].style.zIndex =
            pages.length - currentPage;
    }
}

initializeBook();
