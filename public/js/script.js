window.addEventListener('scroll', ()=>
{
    {
        let container_navbar = document.getElementById('container_navbar');

        if(window.scrollY > 150 )
        {
            container_navbar.classList.add('scroll');           
        }
        else
        {
            container_navbar.classList.remove('scroll');
        }
    }
});

document.addEventListener("DOMContentLoaded", () => 
{
  const counters = document.querySelectorAll(".counter");
  const duration = 5000; 

  counters.forEach(counter => 
    {
    const target = + counter.textContent;
    let count = 0;
    const increment = target / (duration / 16);

    const updateCounter = () => 
    {
      count += increment;
      if (count < target) 
        {
            counter.textContent = Math.floor(count);
            requestAnimationFrame(updateCounter);
      } else 
        {
            counter.textContent = target; 
        }
    };

    counter.textContent = 0;
    updateCounter();
  });
});

const items = document.querySelectorAll('.item_navbar');
const checkbox = document.getElementById('label_check');

items.forEach(item =>
{
  item.addEventListener('click', ()=>
    {
      checkbox.checked = false;
    });
});


