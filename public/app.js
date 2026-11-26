const filters=document.querySelector('[data-filters]');
if(filters){
  filters.hidden=false;
  filters.addEventListener('click',event=>{
    const button=event.target.closest('button[data-filter]'); if(!button)return;
    filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    let count=0;
    document.querySelectorAll('[data-category]').forEach(card=>{card.hidden=button.dataset.filter!=='Todos'&&card.dataset.category!==button.dataset.filter;if(!card.hidden)count++;});
    document.querySelector('[data-results]').textContent=`${count} ${count===1?'proyecto':'proyectos'}`;
  });
}
