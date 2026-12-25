// Completely synthetic: no calls to external systems.
const people = [{personId:'qa1',profileSlug:'qa_ambiguous',name:'QA Ambiguo',profilePage:'roster_details.html'},{personId:'qa2',profileSlug:'qa_certain',name:'QA Certo',profilePage:'roster_details.html'}];
const make = rows=>({people:new Map(rows.map(p=>[p.personId,p])),memberships:rows.map(p=>({personId:p.personId,seasonId:'2099-00',categoryId:'player'})),recognitions:[],ruolo:()=>''});
window.BrewersData=window.BrewersSafe=window.BrewersMedia=window.BrewersSportsSource=window.BrewersSports={qa:true};
window.BrewersSportsSite={label:s=>s};
window.Kit={roster:async callback=>{if(callback)setTimeout(()=>{window.identityVerified=true;callback(make([people[1]]))},2500);return make(people)},carica:()=>new Promise(()=>{}),articoli:async()=>[],foto:p=>p};
