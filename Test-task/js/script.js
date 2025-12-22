document.addEventListener('DOMContentLoaded', function() {
    var items = document.querySelectorAll('.card-active');
    
    items.forEach(function(item) {
        var button = item.querySelector('.btn');
        
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            item.classList.add('card-loading');
        });
        
        item.addEventListener('mouseleave', function() {
            if (item.classList.contains('card-loading')) {
                item.classList.remove('card-loading');
                item.classList.add('card-selected');
            }
        });
        
        item.addEventListener('click', function() {
            if (item.classList.contains('card-selected')) {
                item.classList.remove('card-selected');
            }
        });
    });
});