// Flicker system
function triggerFlicker() {
    const header = document.querySelector('.header-link h1');
    if (!header) return;

    header.classList.remove('glitch-trigger');
    void header.offsetWidth;
    header.classList.add('glitch-trigger');

    const nextTime = Math.random() * 6000 + 1000;
    setTimeout(triggerFlicker, nextTime);
}
triggerFlicker();

// Footer domain grabber
function updateFooterSlug() {
    const rawHostname = window.location.hostname || "localhost";
    const hostname = rawHostname.replace(/^\[|\]$/g, '');
    const footerElement = document.getElementById('sys-footer-slug');

    const ipv4Regex = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
    const ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
    const isIpAddress = ipv4Regex.test(hostname) || ipv6Regex.test(hostname);

    if (footerElement) {
        if (isIpAddress) {
            footerElement.innerHTML = `&copy; purga.pw | no valid hostname (likely a relay)`;
        } else {
            const domainFirstPart = hostname.split('.')[0].toLowerCase();
            footerElement.innerHTML = `&copy; purga.pw | ${domainFirstPart} `;
        }
    }
}
updateFooterSlug();
