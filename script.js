const c=window.PROFILE_CONFIG||{};
const put=(id,v)=>{const e=document.getElementById(id);if(e&&v!==undefined)e.textContent=v};
put("displayName",c.name);put("tagline",c.tagline);put("location",c.location);put("handle",c.username);put("country",c.country);put("status",c.status);put("views",c.views);
const featured=document.getElementById("featuredLink");if(featured)featured.href=c.featuredUrl||"#";
const ids={discord:"discordLink",instagram:"instagramLink",roblox:"robloxLink",steam:"steamLink"};
for(const [k,id] of Object.entries(ids)){const e=document.getElementById(id),u=c.socials?.[k]||"";if(e){if(u)e.href=u;else e.hidden=true}}
