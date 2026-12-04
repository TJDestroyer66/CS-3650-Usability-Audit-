(() => {
  "use strict";
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const STORAGE_KEY = "studyflow-phase3-tasks-v1";
  const form = $("#task-form"), dialog = $("#task-dialog"), detailDialog = $("#detail-dialog");
  const detailsStep = $("#details-step"), reviewStep = $("#review-step");
  const statusMessage = $("#status-message"), toastRegion = $("#toast-region");
  const fields = {title:$("#task-title"), course:$("#task-course"), description:$("#task-description"), due:$("#task-due")};
  let tasks = loadTasks(), activeView = "dashboard", editingId = null, selectedTaskId = null, lastFocused = null, isSaving = false;

  function isoDate(date) { const d=new Date(date); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); }
  const today = () => isoDate(new Date());
  function addDays(n) { const d=new Date(); d.setDate(d.getDate()+n); return isoDate(d); }
  function starterTasks() {
    return [
      {id:"seed-1",title:"Read chapter 6",course:"Psychology",description:"Read the chapter and write down the key terms and concepts.",due:addDays(3),priority:"Medium",completed:false,createdAt:Date.now()-5000},
      {id:"seed-2",title:"Finish biology lab report",course:"Biology 101",description:"Review the results and write the conclusion.",due:addDays(1),priority:"High",completed:false,createdAt:Date.now()-4000},
      {id:"seed-3",title:"Submit discussion response",course:"Computer Science",description:"Reply to two classmates with thoughtful feedback.",due:addDays(-1),priority:"Low",completed:false,createdAt:Date.now()-3000},
      {id:"seed-4",title:"Review lecture notes",course:"Psychology",description:"Review notes from the last lecture before the quiz.",due:addDays(-2),priority:"Medium",completed:true,createdAt:Date.now()-2000},
      {id:"seed-5",title:"Database design worksheet",course:"Computer Science",description:"Practice entity relationships and normalization.",due:addDays(6),priority:"High",completed:false,createdAt:Date.now()-1000}
    ];
  }
  function loadTasks() {
    try { const saved=localStorage.getItem(STORAGE_KEY); if(saved) { const parsed=JSON.parse(saved); if(Array.isArray(parsed)) return parsed; } } catch(e) {}
    return starterTasks();
  }
  function persist() { try { localStorage.setItem(STORAGE_KEY,JSON.stringify(tasks)); } catch(e) { announce("Your browser could not save changes. They may not persist after refresh."); } }
  function formatDate(value) { if(!value)return "No due date"; return new Intl.DateTimeFormat(undefined,{month:"short",day:"numeric",year:"numeric"}).format(new Date(value+"T12:00:00")); }
  function isOverdue(t) { return !t.completed && t.due < today(); }
  function announce(message) { statusMessage.textContent=""; window.setTimeout(()=>statusMessage.textContent=message,30); }
  function toast(message,type="success") { const el=document.createElement("div"); el.className=`toast ${type}`; el.textContent=message; toastRegion.append(el); window.setTimeout(()=>el.remove(),3200); }
  function counts() { return {total:tasks.length,done:tasks.filter(t=>t.completed).length,todo:tasks.filter(t=>!t.completed).length,overdue:tasks.filter(isOverdue).length}; }
  function updateSummary() {
    const c=counts(), pct=c.total?Math.round(c.done/c.total*100):0;
    $("#total-count").textContent=c.total; $("#completed-count").textContent=c.done; $("#remaining-count").textContent=c.todo;
    $("#overdue-caption").textContent=c.overdue?`${c.overdue} overdue — review these soon`:"Keep your momentum";
    $("#nav-all-count").textContent=c.total;
    ["progress-ring","progress-ring-large"].forEach(id=>{const el=$("#"+id); if(el)el.style.setProperty("--progress",`${pct}%`);});
    ["progress-percent","progress-percent-large"].forEach(id=>{const el=$("#"+id);if(el)el.textContent=`${pct}%`;});
    $("#progress-done").textContent=c.done; $("#progress-todo").textContent=c.todo;
    $("#progress-description").textContent=c.total?`${c.done} of ${c.total} tasks completed.`:"Add a task to start building your progress.";
    renderCourseProgress();
  }
  function priorityRank(p) { return ({High:0,Medium:1,Low:2})[p] ?? 3; }
  function sortTasks(items, mode="due-asc") {
    return [...items].sort((a,b)=>{
      if(mode==="due-desc") return b.due.localeCompare(a.due);
      if(mode==="priority") return priorityRank(a.priority)-priorityRank(b.priority)||a.due.localeCompare(b.due);
      if(mode==="title") return a.title.localeCompare(b.title);
      return a.due.localeCompare(b.due);
    });
  }
  function taskCard(task) {
    const article=document.createElement("article"); article.className=`task-card${task.completed?" is-complete":""}`;
    const check=document.createElement("input"); check.type="checkbox"; check.className="task-check"; check.checked=task.completed;
    check.setAttribute("aria-label",`${task.completed?"Mark incomplete":"Mark complete"}: ${task.title}`);
    check.addEventListener("change",()=>toggleComplete(task.id,check.checked));
    const body=document.createElement("div"); body.className="task-body";
    const title=document.createElement("button"); title.type="button"; title.className="task-title-button"; title.textContent=task.title; title.addEventListener("click",()=>openDetails(task.id));
    const course=document.createElement("p"); course.className="task-course"; course.textContent=task.course;
    body.append(title,course);
    if(task.description){const desc=document.createElement("p");desc.className="task-description";desc.textContent=task.description;body.append(desc);}
    const meta=document.createElement("div");meta.className="task-meta";
    const priority=document.createElement("span");priority.className=`priority-pill ${task.priority}`;priority.textContent=task.priority;
    const due=document.createElement("span");due.className=`due-date${isOverdue(task)?" overdue":""}`;due.textContent=isOverdue(task)?`Overdue · ${formatDate(task.due)}`:`Due ${formatDate(task.due)}`;
    const actions=document.createElement("button");actions.type="button";actions.className="more-button";actions.textContent="Details";actions.setAttribute("aria-label",`View details for ${task.title}`);actions.addEventListener("click",()=>openDetails(task.id));
    meta.append(priority,due,actions);article.append(check,body,meta);return article;
  }
  function renderList(targetId, emptyId, items, emptyMessage) {
    const list=$("#"+targetId), empty=$("#"+emptyId); list.replaceChildren();
    items.forEach(t=>list.append(taskCard(t)));
    list.hidden=items.length===0; empty.hidden=items.length!==0;
    if(emptyMessage){const p=empty.querySelector("p");if(p)p.textContent=emptyMessage;}
  }
  function renderDashboard() {
    const focus=sortTasks(tasks.filter(t=>!t.completed), "due-asc").slice(0,4);
    renderList("dashboard-task-list","dashboard-empty",focus);
    const mini=sortTasks(tasks.filter(t=>!t.completed && !isOverdue(t)),"due-asc").slice(0,3), holder=$("#upcoming-mini-list");holder.replaceChildren();
    if(!mini.length){const p=document.createElement("p");p.className="muted small-muted";p.textContent="No upcoming deadlines.";holder.append(p);}
    mini.forEach(t=>{const row=document.createElement("div");row.className="mini-task";const name=document.createElement("span");name.textContent=t.title;const date=document.createElement("small");date.textContent=formatDate(t.due);row.append(name,date);holder.append(row);});
  }
  function renderAllTasks() {
    const search=$("#search-input").value.trim().toLowerCase(), course=$("#course-filter").value, priority=$("#priority-filter").value, sort=$("#sort-select").value;
    const items=sortTasks(tasks.filter(t=>(course==="all"||t.course===course)&&(priority==="all"||t.priority===priority)&&`${t.title} ${t.course} ${t.description||""}`.toLowerCase().includes(search)),sort);
    $("#list-count").textContent=`${items.length} ${items.length===1?"task":"tasks"}`;
    renderList("all-task-list","all-empty",items);
  }
  function updateCourseFilter() {
    const select=$("#course-filter"), current=select.value, courses=[...new Set(tasks.map(t=>t.course))].sort();
    select.replaceChildren(new Option("All courses","all"));
    courses.forEach(c=>select.add(new Option(c,c)));
    select.value=courses.includes(current)?current:"all";
  }
  function renderCourseProgress() {
    const holder=$("#course-progress-list"); if(!holder)return;holder.replaceChildren();
    const courses=[...new Set(tasks.map(t=>t.course))].sort();
    if(!courses.length){holder.textContent="No course data yet.";return;}
    courses.forEach(course=>{const group=tasks.filter(t=>t.course===course), done=group.filter(t=>t.completed).length,pct=Math.round(done/group.length*100);
      const row=document.createElement("div");row.className="course-progress-row";
      const top=document.createElement("div");top.className="course-progress-top";const name=document.createElement("strong");name.textContent=course;const value=document.createElement("span");value.textContent=`${done}/${group.length}`;top.append(name,value);
      const track=document.createElement("div");track.className="bar-track";const bar=document.createElement("div");bar.className="bar-fill";bar.style.width=`${pct}%`;track.append(bar);row.append(top,track);holder.append(row);
    });
  }
  function renderAll() {
    updateSummary();updateCourseFilter();renderDashboard();renderAllTasks();
    renderList("upcoming-task-list","upcoming-empty",sortTasks(tasks.filter(t=>!t.completed&&!isOverdue(t))));
    renderList("overdue-task-list","overdue-empty",sortTasks(tasks.filter(isOverdue)));
    renderList("completed-task-list","completed-empty",sortTasks(tasks.filter(t=>t.completed),"due-desc"));
  }
  function setView(view) {
    activeView=view;
    $$(".view").forEach(el=>el.hidden=el.id!==`view-${view}`);
    $$("[data-view-link]").forEach(el=>{const active=el.dataset.viewLink===view;el.classList.toggle("active",active);if(active)el.setAttribute("aria-current","page");else el.removeAttribute("aria-current");});
    const titles={dashboard:"Dashboard",tasks:"All tasks",upcoming:"Upcoming deadlines",overdue:"Overdue tasks",completed:"Completed tasks",progress:"My progress"};
    $("#page-title").textContent=titles[view]||"Dashboard";
    if(view==="tasks")renderAllTasks();
    $("#main-content").scrollIntoView({behavior:"smooth",block:"start"});
  }
  function toggleComplete(id,complete) {
    const task=tasks.find(t=>t.id===id);if(!task)return;task.completed=complete;persist();renderAll();toast(complete?"Task marked complete.":"Task moved back to to do.");announce(`${task.title} ${complete?"completed":"marked incomplete"}.`);
  }
  function clearErrors() {
    ["title","course","due"].forEach(name=>{const input=fields[name],error=$("#"+name+"-error");input.removeAttribute("aria-invalid");error.hidden=true;error.textContent="";});
    $("#review-error").hidden=true;
  }
  function validate() {
    clearErrors();let valid=true,first=null;
    [["title",v=>!!v.trim(),"Enter a task title."],["course",v=>!!v.trim(),"Enter the course name."],["due",v=>!!v,"Choose a due date."]].forEach(([name,check,msg])=>{
      const input=fields[name];if(!check(input.value)){input.setAttribute("aria-invalid","true");const error=$("#"+name+"-error");error.textContent=msg;error.hidden=false;valid=false;first ||= input;}
    });
    if(fields.due.value&&fields.due.value<today()){fields.due.setAttribute("aria-invalid","true");$("#due-error").textContent="Choose today or a future date.";$("#due-error").hidden=false;valid=false;first ||= fields.due;}
    if(!valid){first.focus();announce("Some task details need attention. Please review the error messages.");}
    return valid;
  }
  function currentTask() { return {title:fields.title.value.trim(),course:fields.course.value.trim(),description:fields.description.value.trim(),due:fields.due.value,priority:$('input[name="priority"]:checked').value}; }
  function showFormStep(step) {
    detailsStep.hidden=step!=="details";reviewStep.hidden=step!=="review";
    $$("[data-step-indicator]").forEach(el=>{const n=Number(el.dataset.stepIndicator);el.classList.toggle("active",n===(step==="details"?1:2));el.classList.toggle("done",n<(step==="details"?1:2));});
    (step==="details"?fields.title:$("#back-to-details")).focus();
  }
  function openForm(task=null) {
    lastFocused=document.activeElement;editingId=task?.id||null;form.reset();clearErrors();fields.due.min=today();
    $("#dialog-title").textContent=task?"Edit task":"Create a new task";
    $("#dialog-description").textContent=task?"Update the details for this task.":"Break your work into a clear next step.";
    if(task){fields.title.value=task.title;fields.course.value=task.course;fields.description.value=task.description||"";fields.due.value=task.due;$(`input[name="priority"][value="${task.priority}"]`).checked=true;}
    updateCounters();dialog.hidden=false;document.body.classList.add("modal-open");showFormStep("details");
  }
  function closeForm() { if(isSaving)return;dialog.hidden=true;document.body.classList.remove("modal-open");if(lastFocused?.focus)lastFocused.focus(); }
  function updateCounters() { $("#title-counter").textContent=`${fields.title.value.length}/80`;$("#description-counter").textContent=`${fields.description.value.length}/300`; }
  function renderReview() {
    const task=currentTask(),dl=$("#review-details");dl.replaceChildren();
    [["Task title",task.title],["Course",task.course],["Description",task.description||"No description added"],["Due date",formatDate(task.due)],["Priority",task.priority]].forEach(([label,value])=>{const row=document.createElement("div"),dt=document.createElement("dt"),dd=document.createElement("dd");dt.textContent=label;dd.textContent=value;row.append(dt,dd);dl.append(row);});
  }
  function openDetails(id) {
    const task=tasks.find(t=>t.id===id);if(!task)return;selectedTaskId=id;lastFocused=document.activeElement;
    $("#detail-title").textContent=task.title;const holder=$("#detail-content");holder.replaceChildren();
    const fieldsToShow=[["Course",task.course],["Description",task.description||"No description added"],["Due date",formatDate(task.due)],["Priority",task.priority],["Status",task.completed?"Completed":isOverdue(task)?"Overdue":"To do"]];
    fieldsToShow.forEach(([label,value])=>{const row=document.createElement("div"),dt=document.createElement("strong"),dd=document.createElement("p");dt.textContent=label;dd.textContent=value;row.append(dt,dd);holder.append(row);});
    $("#detail-complete").textContent=task.completed?"Mark as to do":"Mark complete";
    detailDialog.hidden=false;document.body.classList.add("modal-open");$("#close-detail").focus();
  }
  function closeDetails(){detailDialog.hidden=true;document.body.classList.remove("modal-open");if(lastFocused?.focus)lastFocused.focus();}
  function deleteSelected() {
    const task=tasks.find(t=>t.id===selectedTaskId);if(!task)return;
    if(!window.confirm(`Delete "${task.title}"? This cannot be undone.`))return;
    tasks=tasks.filter(t=>t.id!==selectedTaskId);persist();closeDetails();renderAll();toast("Task deleted.");announce("Task deleted.");
  }
  function trapFocus(modal,e) {
    if(e.key!=="Tab")return;const items=$$("button:not(:disabled),input:not(:disabled),textarea:not(:disabled),select:not(:disabled),a[href]",modal).filter(el=>!el.hidden&&el.offsetParent!==null);
    if(!items.length)return;const first=items[0],last=items[items.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }

  $("#today-label").textContent=new Intl.DateTimeFormat(undefined,{weekday:"long",month:"short",day:"numeric"}).format(new Date());
  fields.due.min=today();
  $("#add-task-top").addEventListener("click",()=>openForm());
  $$("[data-open-create]").forEach(b=>b.addEventListener("click",()=>openForm()));
  $("#close-dialog").addEventListener("click",closeForm);$("#cancel-task").addEventListener("click",closeForm);
  dialog.addEventListener("click",e=>{if(e.target===dialog)closeForm();});
  $("#continue-review").addEventListener("click",()=>{if(validate()){renderReview();showFormStep("review");announce("Review your task details before saving.");}});
  $("#back-to-details").addEventListener("click",()=>showFormStep("details"));
  form.addEventListener("submit",e=>{
    e.preventDefault();if(isSaving||!validate())return;const data=currentTask();
    if(editingId){const existing=tasks.find(t=>t.id===editingId);if(existing)Object.assign(existing,data);}
    else tasks.push({id:`task-${Date.now()}-${Math.random().toString(16).slice(2,7)}`,...data,completed:false,createdAt:Date.now()});
    persist();renderAll();const verb=editingId?"updated":"created";closeForm();toast(`Task ${verb} successfully.`);announce(`Task ${verb}: ${data.title}.`);
  });
  $("#close-detail").addEventListener("click",closeDetails);detailDialog.addEventListener("click",e=>{if(e.target===detailDialog)closeDetails();});
  $("#detail-edit").addEventListener("click",()=>{const task=tasks.find(t=>t.id===selectedTaskId);closeDetails();if(task)openForm(task);});
  $("#detail-delete").addEventListener("click",deleteSelected);
  $("#detail-complete").addEventListener("click",()=>{const task=tasks.find(t=>t.id===selectedTaskId);if(!task)return;toggleComplete(task.id,!task.completed);closeDetails();});
  $("#search-input").addEventListener("input",renderAllTasks);
  ["course-filter","priority-filter","sort-select"].forEach(id=>$("#"+id).addEventListener("change",renderAllTasks));
  function clearFilters(){ $("#search-input").value="";$("#course-filter").value="all";$("#priority-filter").value="all";$("#sort-select").value="due-asc";renderAllTasks(); }
  $("#clear-filters").addEventListener("click",clearFilters);$("#empty-clear").addEventListener("click",clearFilters);
  $$("[data-view-link]").forEach(el=>el.addEventListener("click",e=>{if(el.tagName==="A")e.preventDefault();setView(el.dataset.viewLink);}));
  $("#reset-demo").addEventListener("click",()=>{if(!window.confirm("Restore the original demo tasks? Your current browser task changes will be replaced."))return;tasks=starterTasks();persist();clearFilters();renderAll();setView("dashboard");toast("Demo data restored.");announce("Demo data restored for the next participant.");});
  fields.title.addEventListener("input",updateCounters);fields.description.addEventListener("input",updateCounters);
  fields.course.addEventListener("input",()=>{if(fields.course.value.trim()){fields.course.removeAttribute("aria-invalid");$("#course-error").hidden=true;}});
  fields.title.addEventListener("input",()=>{if(fields.title.value.trim()){fields.title.removeAttribute("aria-invalid");$("#title-error").hidden=true;}});
  fields.due.addEventListener("change",()=>{if(fields.due.value&&fields.due.value>=today()){fields.due.removeAttribute("aria-invalid");$("#due-error").hidden=true;}});
  document.addEventListener("keydown",e=>{
    if(!dialog.hidden){if(e.key==="Escape"){e.preventDefault();closeForm();}else trapFocus(dialog,e);}
    else if(!detailDialog.hidden){if(e.key==="Escape"){e.preventDefault();closeDetails();}else trapFocus(detailDialog,e);}
  });
  renderAll();
})();