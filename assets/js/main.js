/* Erode Best Packers & Movers - page scripts
   Loaded as a normal (non-deferred) script BEFORE Livewire/Alpine so that
   handleCounter / testimonialScroll / popupModal exist when Alpine starts. */

function handleCounter() {
    return {
        first: 0,
        second: 0,
        init() {
            let f = setInterval(() => {
                if (this.first < 100) this.first++;
                else clearInterval(f);
            }, 25);

            let s = setInterval(() => {
                if (this.second < 24) this.second++;
                else clearInterval(s);
            }, 80);
        }
    }
}

function testimonialScroll() {
    return {
        open: 1,
        init() {
            let cardHold = document.querySelector("#testimonial_card");
            let currentScroll = 0;
            let clientWidth = cardHold.scrollWidth / cardHold.childElementCount;
            setInterval(() => {
                currentScroll += clientWidth
                if (currentScroll >= cardHold.scrollWidth) {
                    currentScroll = 0
                }
                cardHold.scrollLeft = currentScroll
            }, 2000);
        },
        toggle(n) {
            this.open = n;
        }
    }
}

document.addEventListener('alpine:init', () => {
    Alpine.data('popupModal', () => ({
        open: false,
        name: '',
        phone: '',
        service: '',
        location: '',

        toggle() {
            this.open = !this.open
        },

        submit() {
            if (!this.name.trim() || !this.phone.trim() || !this.service || !this.location) {
                alert('Please fill in all the fields.');
                return;
            }
            const msg = 'Hello, I would like a free quote.\n' +
                'Name: ' + this.name + '\n' +
                'Phone: ' + this.phone + '\n' +
                'Service: ' + this.service + '\n' +
                'Location: ' + this.location;
            window.open('https://wa.me/919500267008?text=' + encodeURIComponent(msg), '_blank');
            this.open = false;
        }
    }))
})
