const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const formattedDateServer = function (d = new Date()) {
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) {
        month = '0' + month;
    }
    if (day.length < 2) {
        day = '0' + day;
    }

    return `${year}/${month}/${day}`;
};


export const formattedDate3 = function (date) {
    let d = new Date(date)
    let month = String(d.getMonth());
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) {
        month = '0' + month;
    }
    if (day.length < 2) {
        day = '0' + day;
    }

    return `${day} ${months[d.getMonth()]} ${year}`;
};

export const formattedDateServer1 = function (date) {
    let d = new Date(date)
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) {
        month = '0' + month;
    }
    if (day.length < 2) {
        day = '0' + day;
    }

    return `${day}/${month}/${year}`;
};

export const  getDaysLeft = (endDate) => {
    if (!endDate) return 0;
    const now = new Date();
    const expiryDate = new Date(endDate);
    const msPerDay = 1000 * 60 * 60 * 24;
    const diff = Math.ceil((expiryDate - now) / msPerDay);
    return diff > 0 ? diff : 0;
  };

  export const formatMonth = (dateStr, format = 'long') => {
  const [year, month] = dateStr?.split('-');
  const date = new Date(`${year}-${month}-01`);

  return date.toLocaleString('en-US', { month: format }); // 'short' = 'Aug', 'long' = 'August'
}
