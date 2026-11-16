
    const mobileNav = document.getElementById("mobileNav");
    const bars = document.querySelector('.bars');
    const close = document.querySelector('.close');
    const elMobile = document.querySelectorAll('#mobileNav span');
    

    // bars.addEventListener("click", function() {
    //     this.classList.add('deactive');
    //     close.classList.remove('deactive');
        
    //     mobileNav.classList.toggle("left-[-100%]");
    // })

    // close.addEventListener("click", function() {
    //     this.classList.add('deactive');
    //     bars.classList.remove('deactive');

    //     mobileNav.classList.toggle("left-[-100%]");
    // })

    // function closeMobile(event) {
    //     close.classList.add('deactive');
    //     bars.classList.remove('deactive');
    //     mobileNav.classList.toggle("left-[-100%]");
    // }

    // elMobile.forEach(el => el.addEventListener("click", closeMobile));

    // closeMobile();

//modal
const modalWrap = document.querySelector('.modal-wrap');
const hideButton = document.querySelector('.hide');
const modalStorageKey = 'baristaModalClosed';

if (modalWrap && hideButton) {
  let modalTimeoutId = null;
  let wasClosed = false;

  try {
    wasClosed = sessionStorage.getItem(modalStorageKey) === 'true';
  } catch (error) {
    wasClosed = false;
  }

  const hideModal = () => {
    modalWrap.classList.remove('show');
    wasClosed = true;

    try {
      sessionStorage.setItem(modalStorageKey, 'true');
    } catch (error) {}

    if (modalTimeoutId) {
      clearTimeout(modalTimeoutId);
      modalTimeoutId = null;
    }
  };

  const showModal = () => {
    const isMobile = window.matchMedia('(max-width: 560px)').matches;
    if (isMobile && !wasClosed) {
      modalWrap.classList.add('show');
    }
  };

  hideButton.addEventListener('click', hideModal);

  window.addEventListener('resize', () => {
    if (!window.matchMedia('(max-width: 560px)').matches) {
      modalWrap.classList.remove('show');
    }
  });

  if (!wasClosed && window.matchMedia('(max-width: 560px)').matches) {
    modalTimeoutId = setTimeout(showModal, 2000);
  }
}


// once show info-text cakes
const infoCakes = document.querySelector('#products div:first-child');

function addInfo() {
    // alert('now is OK');
    if(window.innerWidth < 768) {
        infoCakes.classList.remove('scale-0');
        infoCakes.classList.add('active');
    }
}

// let startFunc = _.once(addInfo);

// document.addEventListener("scroll", function() {
    
//     if ((pageYOffset + 240) - (infoCakes.offsetTop) > 0) {
//         startFunc();
//     }
// });

// once show info-text coffee
const infoCup = document.querySelector('.infoCoffeeCup');

function cupInfo() {
    if(window.innerWidth < 768) {
        infoCup.classList.remove('scale-0');
        infoCup.classList.add('active')
    }
};

// let startCupInfo = _.once(cupInfo);

// document.addEventListener("scroll", function() {
    
//     if ((pageYOffset + 240) - (infoCup.offsetTop) > 0) {
//         startCupInfo();
//     }
// });



