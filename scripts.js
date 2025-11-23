const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = innerWidth;
canvas.height = innerHeight;

let particles = [];
for (let i = 0; i < 150; i++) {
    particles.push({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: Math.random() * 2 + 1,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5,
        color: `rgba(80, 255, 140, ${Math.random() * 0.3 + 0.1})`
    });
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        particles.forEach(p2 => {
            const dx = p.x - p2.x;
            const dy = p.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(80, 255, 140, ${0.1 * (1 - distance / 100)})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            }
        });

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
    });
    requestAnimationFrame(animate);
}
animate();

const carousel = new bootstrap.Carousel(document.getElementById('carouselExampleIndicators'), {
    interval: false,
    wrap: true
});

function animateSlideElements(slideIndex) {
    const activeSlide = document.querySelectorAll('.carousel-item')[slideIndex];

    document.querySelectorAll('.text-content, .card-slide, .agent-img, .tech-icon, .ecosystem-img, .equation-box, .pop-cycle, .slide-title, .slide-number, .feature-item').forEach(el => {
        el.classList.remove('visible', 'show');
    });

    setTimeout(() => {
        activeSlide.querySelectorAll('.slide-title, .slide-number').forEach(el => {
            el.classList.add('visible');
        });

        setTimeout(() => {
            activeSlide.querySelectorAll('.text-content').forEach(el => {
                el.classList.add('visible');
            });
        }, 100);

        setTimeout(() => {
            activeSlide.querySelectorAll('.card-slide').forEach(el => {
                el.classList.add('show');
            });
        }, 200);

        setTimeout(() => {
            activeSlide.querySelectorAll('.tech-icon').forEach((icon, index) => {
                setTimeout(() => {
                    icon.classList.add('visible');
                }, index * 50);
            });
        }, 300);

        setTimeout(() => {
            activeSlide.querySelectorAll('.agent-img').forEach((img, index) => {
                setTimeout(() => {
                    img.classList.add('visible');
                }, index * 80);
            });
        }, 400);

        setTimeout(() => {
            activeSlide.querySelectorAll('.ecosystem-img').forEach(el => {
                el.classList.add('visible');
            });
        }, 500);

        setTimeout(() => {
            activeSlide.querySelectorAll('.equation-box').forEach(el => {
                el.classList.add('visible');
            });
        }, 500);

        setTimeout(() => {
            activeSlide.querySelectorAll('.pop-cycle').forEach(el => {
                el.classList.add('visible');
            });
        }, 500);

        setTimeout(() => {
            activeSlide.querySelectorAll('.feature-item').forEach((item, index) => {
                setTimeout(() => {
                    item.classList.add('visible');
                }, index * 100);
            });
        }, 600);

    }, 150);
}

document.addEventListener('DOMContentLoaded', function () {
    animateSlideElements(0);
});

const carouselEl = document.querySelector('#carouselExampleIndicators');
carouselEl.addEventListener('slid.bs.carousel', function (event) {
    const activeIndex = event.to;

    document.querySelectorAll('.indicator').forEach((indicator, index) => {
        if (index === activeIndex) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });

    animateSlideElements(activeIndex);
});

document.querySelectorAll('.indicator').forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        carousel.to(index);
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        carousel.prev();
    } else if (e.key === 'ArrowRight') {
        carousel.next();
    }
});

window.addEventListener('resize', () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
});

