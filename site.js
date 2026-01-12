// SimpleDevTools Site-wide JavaScript
// Handles theme toggle, mobile menu, and other common functionality

// Initialize Icons
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    
    // Initialize theme
    initializeTheme();
    
    // Initialize mobile menu
    initializeMobileMenu();
    
    // Re-initialize icons after dynamic content changes
    setTimeout(() => {
        lucide.createIcons();
    }, 100);
});

// Theme Management
function initializeTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            
            if (document.documentElement.classList.contains('dark')) {
                localStorage.theme = 'dark';
            } else {
                localStorage.theme = 'light';
            }
            
            // Re-initialize icons after theme change
            setTimeout(() => {
                lucide.createIcons();
            }, 50);
        });
    }
}

// Mobile Menu Management
function initializeMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuToggle && mobileMenu) {
        // Toggle mobile menu
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            
            // Update icon
            const icon = mobileMenuToggle.querySelector('i');
            if (icon) {
                if (mobileMenu.classList.contains('hidden')) {
                    icon.setAttribute('data-lucide', 'menu');
                } else {
                    icon.setAttribute('data-lucide', 'x');
                }
                lucide.createIcons();
            }
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (event) => {
            if (!mobileMenuToggle.contains(event.target) && !mobileMenu.contains(event.target)) {
                mobileMenu.classList.add('hidden');
                
                // Reset icon to menu
                const icon = mobileMenuToggle.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            }
        });
        
        // Close mobile menu on escape key
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                
                // Reset icon to menu
                const icon = mobileMenuToggle.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            }
        });
        
        // Close mobile menu on window resize (desktop view)
        window.addEventListener('resize', () => {
            if (window.innerWidth >= 768) {
                mobileMenu.classList.add('hidden');
                
                // Reset icon to menu
                const icon = mobileMenuToggle.querySelector('i');
                if (icon) {
                    icon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            }
        });
    }
}

// Utility function to update footer content
function updateFooter() {
    const footer = document.querySelector('footer');
    if (!footer) return;
    
    // Check if footer already has the updated structure
    if (footer.querySelector('.footer-site-links')) return;
    
    // Find the footer content area
    const footerContent = footer.querySelector('.max-w-7xl');
    if (!footerContent) return;
    
    // Update footer structure with site links and developer credit
    const newFooterHTML = `
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div class="col-span-1 md:col-span-2">
                <div class="flex items-center gap-2 mb-4">
                    <img src="logo.png" alt="SimpleDevTools - Privacy-First Developer Tools Logo" class="w-8 h-8">
                    <span class="font-display font-semibold tracking-tight text-neutral-900 dark:text-white">SimpleDevTools</span>
                </div>
                <p class="text-neutral-500 dark:text-neutral-400 max-w-xs leading-relaxed">
                    Privacy-first utilities for the modern web. Built for developers, by developers.
                </p>
            </div>

            <div>
                <h4 class="font-medium mb-4 text-neutral-900 dark:text-white">Legal</h4>
                <ul class="space-y-2 text-neutral-500 dark:text-neutral-400">
                    <li><a href="/privacy-policy" class="hover:text-black dark:hover:text-white transition-colors">Privacy Policy</a></li>
                    <li><a href="/terms" class="hover:text-black dark:hover:text-white transition-colors">Terms of Service</a></li>
                </ul>
            </div>

            <div class="footer-site-links">
                <h4 class="font-medium mb-4 text-neutral-900 dark:text-white">Site Links</h4>
                <ul class="space-y-2 text-neutral-500 dark:text-neutral-400">
                    <li><a href="/json-formatter" class="hover:text-black dark:hover:text-white transition-colors">JSON Formatter</a></li>
                    <li><a href="/base64-encoder" class="hover:text-black dark:hover:text-white transition-colors">Base64 Encoder</a></li>
                    <li><a href="/regex-tester" class="hover:text-black dark:hover:text-white transition-colors">Regex Tester</a></li>
                    <li><a href="/uuid-generator" class="hover:text-black dark:hover:text-white transition-colors">UUID Generator</a></li>
                </ul>
            </div>
        </div>

        <div class="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-neutral-200 dark:border-neutral-800">
            <div class="flex items-center gap-4">
                <p class="text-neutral-400 text-xs">&copy; SimpleDevTools.tech. All rights reserved.</p>
                <div class="flex items-center gap-2">
                    <div class="w-2 h-2 rounded-full bg-emerald-500"></div>
                    <span class="text-xs text-neutral-400">Systems Operational</span>
                </div>
            </div>
            <p class="text-neutral-400 text-xs mt-4 md:mt-0">Developed with love by <a href="https://sadmanabid.vercel.app" target="_blank" rel="noopener" class="text-neutral-500 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors">Sadman Abid</a></p>
        </div>
    `;
    
    footerContent.innerHTML = newFooterHTML;
}

// Auto-update footer when DOM is ready
document.addEventListener('DOMContentLoaded', updateFooter);

// Re-initialize icons after footer update
const observer = new MutationObserver(() => {
    lucide.createIcons();
});

observer.observe(document.body, {
    childList: true,
    subtree: true
});
