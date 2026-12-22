/* Research only */
.research-page { padding-bottom: 100px; }
.research-page .page-heading { padding-block: 58px 48px; }
.topic-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(20px, 2.4vw, 38px);
}
.topic-group { --ink: #315dab; --wash: #eef4fb; }
.topic-group:nth-child(2) { --ink: #244780; --wash: #f1f4fb; }
.topic-group:nth-child(3) { --ink: #146374; --wash: #eaf7f6; }
.topic-group h2 {
    font: 700 clamp(21px, 1.8vw, 27px)/1.3 var(--font-heading);
    letter-spacing: -.035em;
    text-align: center;
    color: var(--primary);
    margin-bottom: 22px;
}
.topic {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    text-align: left;
    color: var(--primary);
    background: var(--wash);
    border: 1px solid transparent;
    padding: 22px 22px 14px;
    margin-bottom: 22px;
    transition: border-color .2s, transform .2s;
}
.topic-label {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    min-height: 3em;
    font: 700 clamp(16px,1.25vw,19px)/1.42 var(--font-heading);
    letter-spacing: -.018em;
    text-wrap: balance;
}
.topic-label::after {
    content: "+";
    font: 400 25px/1 var(--font-body);
    color: var(--ink);
}
.topic svg, .detail-art svg { display: block; width: 100%; color: var(--ink); }
.topic svg { height: clamp(112px, 10vw, 154px); margin-top: 8px; }
.topic:focus-visible, .detail-close:focus-visible {
    outline: 3px solid var(--secondary);
    outline-offset: 4px;
}
@media (hover:hover) {
    .topic:hover { border-color: var(--ink); transform: translateY(-3px); }
}
html:has(.research-detail[open]) { overflow: hidden; }
.research-detail {
    margin: auto;
    width: min(1000px,92vw);
    max-height: 88vh;
    max-height: 88dvh;
    border: none;
    padding: 0;
    color: var(--primary);
    overscroll-behavior: contain;
}
.research-detail::backdrop { background: rgba(5,22,48,.63); }
.research-detail[open] { animation: detail-in .2s ease-out; }
@keyframes detail-in {
    from { opacity: 0; transform: translateY(10px); }
}
.detail-head {
    position: sticky;
    top: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 4%;
    background: white;
    border-bottom: 1px solid var(--border);
    font: 700 18px/1.4 var(--font-heading);
    color: var(--secondary);
}
.detail-close { color: var(--primary); width: 44px; height: 44px; font-size: 32px; }
.detail-close:hover { background: var(--sub-background); }
.detail-body { padding: 4% 4% 6%; }
.detail-body h2 {
    font: 700 clamp(23px,2.5vw,34px)/1.3 var(--font-heading);
    letter-spacing: -.035em;
    margin-bottom: 28px;
}
.detail-columns {
    display: grid;
    grid-template-columns: 1fr 1.1fr;
    align-items: start;
    gap: 4%;
}
.detail-art { background: var(--wash); padding: 12% 4%; }
.detail-text { color: #33465d; font-size: 16px; line-height: 1.75; }
.detail-text [lang="ko"] {
    padding-top: 16px;
    margin-top: 16px;
    border-top: 1px solid var(--border);
    word-break: keep-all;
    overflow-wrap: anywhere;
}
@media (max-width: 960px) {
    .topic-grid { grid-template-columns: 1fr; gap: 36px; }
    .topic-group { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 18px; }
    .topic-group h2 { grid-column: 1/-1; margin: 0; text-align: left; }
    .topic { margin: 0; }
}
@media (max-width: 720px) {
    .detail-columns { grid-template-columns: 1fr; gap: 20px; }
    .detail-art { padding: 12px; }
    .detail-art svg { height: 150px; }
    .detail-text { font-size: 15px; }
    .detail-body { padding: 22px; }
    .detail-head { padding: 8px 16px; }
}
@media (max-width: 580px) {
    .research-page .page-heading { padding-block: 40px; }
    .research-page .page-heading h1 { font-size: 34px; }
    .topic-group { grid-template-columns: 1fr; }
    .topic svg { height: 130px; }
    .topic-label { min-height: 0; }
}

