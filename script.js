
        // Smooth scroll for internal links
        document.querySelectorAll('.navbar a[href^="#"], .btn[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
        
        // Number counting animation (retained and fixed to use the new class names)
        document.addEventListener('DOMContentLoaded', function() {
            const resultNumbers = document.querySelectorAll('.result-number');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const number = entry.target;
                        const textContent = number.textContent;
                        
                        // Extract target value and suffix
                        const targetValueMatch = textContent.match(/(\d+)/);
                        const suffix = textContent.replace(/(\d+)/, '').trim() || '';
                        
                        if (!targetValueMatch) return;
                        
                        const targetValue = parseInt(targetValueMatch[0]);
                        const duration = 2000;
                        const step = 20;
                        const increment = targetValue / (duration / step);
                        let current = 0;
                        
                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= targetValue) {
                                number.textContent = targetValue + suffix;
                                clearInterval(timer);
                            } else {
                                number.textContent = Math.floor(current) + suffix;
                            }
                        }, step);
                        
                        observer.unobserve(number);
                    }
                });
            }, { threshold: 0.5 });
            
            resultNumbers.forEach(number => {
                observer.observe(number);
            });
        });
    