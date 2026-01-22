// setup.js - Run this once to initialize your data
document.addEventListener('DOMContentLoaded', function() {
    // Check if data exists
    if (!localStorage.getItem('eliteview_siteData')) {
        // Get initial data
        const data = getSiteData();
        
        // Add more sample data
        data.media = [
            {
                id: 1,
                name: "Security Camera Sample",
                type: "image",
                url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                alt: "Sample security camera image"
            },
            {
                id: 2,
                name: "Office Building",
                type: "image",
                url: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
                alt: "Office building image"
            }
        ];
        
        // Save to localStorage
        saveSiteData(data);
        console.log('Initial data setup complete!');
    }
});