/* ========================================
   16. MEMBERS SUB NAVIGATION
======================================== */

.members-tabs {
    display: flex;
    justify-content: center;
    gap: 45px;
    margin-top: -20px;
    margin-bottom: 75px;
    border-bottom: 1px solid var(--border);
}

.members-tabs a {
    position: relative;
    padding: 18px 5px;
    font-family: var(--font-heading);
    font-size: 16px;
    font-weight: 600;
    color: var(--text-muted);
    transition: color 0.25s ease;
}

.members-tabs a:hover {
    color: var(--primary);
}

.members-tabs a.active {
    color: var(--primary);
}

.members-tabs a.active::after {
    content: "";
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 100%;
    height: 3px;
    background: var(--primary);
}

/* ========================================
   17. PROFILE PHOTO
======================================== */

.profile-photo {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #EDF3FA;
    overflow: hidden;
    flex-shrink: 0;
    aspect-ratio: 3 / 4;
}

.profile-photo img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    z-index: 1;
}

.profile-photo img[hidden] {
    display: none;
}

.profile-photo span {
    font-family: var(--font-heading);
    font-size: 32px;
    font-weight: 600;
    letter-spacing: -0.04em;
    color: #6785AC;
}

/* ========================================
   18. PROFESSOR PROFILE
======================================== */

.professor-page {
    max-width: 1050px;
    padding-bottom: 120px;
}

.professor-profile {
    display: flex;
    align-items: center;
    gap: 75px;
    margin-bottom: 85px;
}

.professor-photo {
    width: 260px;
}

.professor-photo span {
    font-size: 65px;
}

.professor-info {
    flex: 1;
}

.professor-info h2 {
    font-family: var(--font-heading);
    font-size: 36px;
    font-weight: 700;
    letter-spacing: -0.04em;
    line-height: 1.3;
    color: var(--primary);
    margin-bottom: 8px;
}

.professor-korean {
    font-family: 'Pretendard', sans-serif;
    font-size: 21px;
    font-weight: 500;
    color: var(--text);
    margin-bottom: 25px;
}

.professor-position {
    font-family: var(--font-heading);
    font-size: 18px;
    font-weight: 600;
    color: var(--secondary);
    margin-bottom: 10px;
}

.professor-affiliation {
    font-size: 16px;
    line-height: 1.8;
    color: #475569;
    margin-bottom: 25px;
}
/* Contact Information */

.profile-contact {
    display: grid;
    grid-template-columns: 85px 1fr;
    row-gap: 12px;
    font-size: 15px;
}

.profile-contact dt {
    font-weight: 600;
    color: var(--primary);
}

.profile-contact dd {
    color: #475569;
}

.profile-contact a {
    color: var(--secondary);
}

.profile-contact a:hover {
    text-decoration: underline;
}

/* ========================================
   19. EDUCATION & EXPERIENCE
======================================== */

.cv-section {
    margin-top: 70px;
}

.members-section-title {
    font-family: var(--font-heading);
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.035em;
    color: var(--primary);
    padding-bottom: 18px;
    border-bottom: 2px solid var(--primary);
}

.cv-item {
    display: grid;
    grid-template-columns: 215px 1fr;
    gap: 30px;
    padding: 28px 0;
    border-bottom: 1px solid var(--border);
}

.cv-date {
    font-family: var(--font-heading);
    font-size: 15px;
    font-weight: 600;
    color: var(--secondary);
}

.cv-content h3 {
    font-family: var(--font-heading);
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--text);
    margin-bottom: 8px;
}

.cv-content p {
    font-size: 15px;
    line-height: 1.8;
    color: #475569;
}

.cv-content .advisor {
    margin-top: 5px;
    font-size: 14px;
    color: var(--text-muted);
}

/* ========================================
   20. CURRENT MEMBERS
======================================== */

.current-page {
    padding-bottom: 120px;
}

.member-group {
    margin-bottom: 90px;
}

.member-group:last-child {
    margin-bottom: 0;
}

.members-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 55px;
    row-gap: 55px;
    margin-top: 40px;
}

.member-card {
    display: flex;
    align-items: flex-start;
    gap: 25px;
    min-width: 0;
}

.student-photo {
    width: 140px;
}

.member-info {
    flex: 1;
    min-width: 0;
    padding-top: 4px;
}

.member-info h3 {
    font-family: var(--font-heading);
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.035em;
    color: var(--primary);
    line-height: 1.4;
    margin-bottom: 4px;
}

.member-korean {
    font-family: 'Pretendard', sans-serif;
    font-size: 16px;
    font-weight: 500;
    color: #475569;
    margin-bottom: 14px;
}

.member-degree {
    font-size: 14px;
    font-weight: 500;
    color: var(--secondary);
    line-height: 1.6;
    margin-bottom: 7px;
}

.member-education {
    font-size: 13px;
    color: var(--text-muted);
    line-height: 1.6;
    margin-bottom: 14px;
}

.member-research {
    margin-bottom: 15px;
}

.member-research strong {
    display: block;
    font-family: var(--font-heading);
    font-size: 13px;
    font-weight: 700;
    color: var(--primary);
    margin-bottom: 4px;
}

.member-research p {
    font-size: 14px;
    line-height: 1.65;
    color: #475569;
}

.member-email {
    font-size: 13px;
    color: var(--secondary);
    overflow-wrap: anywhere;
}

.member-email:hover {
    text-decoration: underline;
}

/* ========================================
   21. ALUMNI
======================================== */

.alumni-page {
    min-height: 55vh;
    padding-bottom: 120px;
}

.alumni-group {
    margin-bottom: 65px;
}

.empty-message {
    text-align: center;
    padding: 55px 20px;
    font-size: 16px;
    color: var(--text-muted);
    border-bottom: 1px solid var(--border);
}

/* ========================================
   22. MEMBERS RESPONSIVE
======================================== */

@media screen and (max-width: 1050px) {
    .members-grid {
        column-gap: 35px;
    }
    .student-photo {
        width: 115px;
    }
    .member-card {
        gap: 20px;
    }
    .professor-profile {
        gap: 50px;
    }
    .professor-photo {
        width: 220px;
    }
}

@media screen and (max-width: 850px) {
    .members-grid {
        grid-template-columns: 1fr;
        row-gap: 45px;
    }
    .student-photo {
        width: 145px;
    }
    .professor-profile {
        gap: 35px;
    }
    .professor-info h2 {
        font-size: 30px;
    }
    .cv-item {
        grid-template-columns: 170px 1fr;
    }
}

@media screen and (max-width: 650px) {
    .page-heading {
        padding: 50px 0 45px;
    }
    .page-heading h1 {
        font-size: 34px;
    }
    .page-heading::after {
        width: 35px;
        margin-top: 16px;
    }
    .members-tabs {
        gap: 20px;
        margin-bottom: 50px;
    }
    .members-tabs a {
        font-size: 14px;
        padding: 15px 0;
    }
    .professor-profile {
        flex-direction: column;
        align-items: flex-start;
        gap: 30px;
        margin-bottom: 60px;
    }
    .professor-photo {
        width: 190px;
        margin: 0 auto;
    }
    .professor-info {
        width: 100%;
    }
    .professor-info h2 {
        font-size: 28px;
    }
    .members-section-title {
        font-size: 24px;
    }
    .cv-section {
        margin-top: 50px;
    }
    .cv-item {
        grid-template-columns: 1fr;
        gap: 12px;
        padding: 22px 0;
    }
    .cv-content h3 {
        font-size: 17px;
    }
    .student-photo {
        width: 105px;
    }
    .student-photo span {
        font-size: 25px;
    }
    .member-card {
        gap: 18px;
    }
    .member-info h3 {
        font-size: 20px;
    }
    .member-group {
        margin-bottom: 65px;
    }
    .professor-page,
    .current-page,
    .alumni-page {
        padding-bottom: 80px;
    }
}

@media screen and (max-width: 380px) {
    .member-card {
        flex-direction: column;
    }
    .student-photo {
        width: 130px;
    }
    .members-tabs {
        gap: 14px;
    }
}

