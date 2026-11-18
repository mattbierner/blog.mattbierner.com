"use strict";

/**
 * Builds the table of contents sidebar for a post from its top level headings.
 */
(() => {
    const post = document.querySelector('.post');
    const toc = document.querySelector('.toc');
    if (!post || !toc) {
        return;
    }

    const headings = [...post.querySelectorAll(':scope > h1, :scope > h2')];
    if (!headings.length) {
        return;
    }

    // Distance from the top of the window at which a heading counts as the current section
    const highlightOffset = 100;

    const uniqueId = (base) => {
        let id = base;
        for (let i = 2; document.getElementById(id); ++i) {
            id = `${base}-${i}`;
        }
        return id;
    };

    const list = document.createElement('ul');
    const items = headings.map(heading => {
        // Markdown headings get ids automatically, but raw html ones may not
        if (!heading.id) {
            const slug = heading.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
            heading.id = uniqueId(`toc-${slug}`);
        }

        const link = document.createElement('a');
        link.href = `#${heading.id}`;
        link.textContent = heading.textContent;

        const item = document.createElement('li');
        item.className = `toc-${heading.tagName.toLowerCase()}`;
        item.append(link);
        list.append(item);
        return item;
    });

    toc.querySelector('.toc-content').append(list);
    toc.classList.remove('hidden');

    let activeItem;
    const update = () => {
        // Keep the toc level with the top of the post until the post scrolls off the top of the window
        toc.style.top = `${Math.max(post.getBoundingClientRect().top, 0)}px`;

        // Highlight the last heading that has scrolled past the top of the window. Once at the bottom of
        // the page, highlight the final heading since it may never be able to scroll that far.
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;
        const index = atBottom
            ? headings.length - 1
            : headings.findLastIndex(heading => heading.getBoundingClientRect().top <= highlightOffset);
        const item = items[Math.max(index, 0)];
        if (item !== activeItem) {
            activeItem?.classList.remove('toc-active');
            item.classList.add('toc-active');
            activeItem = item;
        }
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
})();
