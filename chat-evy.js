/* Charge la bulle de chat familial (via le tableau de bord, ou le port 8765 en local) */
(function(){var s=document.createElement("script");s.src=(/^https?:$/.test(location.protocol)?location.origin+"/chat-evelyn":"http://localhost:8765")+"/bulle.js";s.async=true;document.head.appendChild(s)})();
