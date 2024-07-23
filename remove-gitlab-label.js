
// Remove all Beta badges, this migh also remove other badges but that use the .badge-pill class
const badges = document.querySelectorAll('#content-body  .badge-pill');
badges.forEach(badge => badge.remove());

// Remove the trial status sidebar widget
const trial = document.querySelector('#duo-pro-trial-status-sidebar-widget');
if (trial) {
    trial.remove();
}
