/*global $*/
/*global confirm*/
/*global location*/
/*global window*/
// The page of one file (views/file.handlebars), which passes its values in #main's data attributes.
$(function () {
  const page = $("#main").data();

  function notify(message, type, delay) {
    $.notify(
      { message: message },
      {
        type: type,
        delay: delay,
        timer: 1000,
        placement: { from: "bottom", align: "center" },
      },
    );
  }

  function showError(err) {
    notify(err.responseText, "danger", 10000);
  }

  $("#shares").on("input", function () {
    const shares = $("#shares").val().split(/\s+/).filter(Boolean);
    const lines = shares.map(function (share, i) {
      return i + 1 + ": " + share;
    });
    $("#fshares").val(lines.join("\n"));
    $("#submitted").text(shares.length + " out of " + page.minimum + " required");
  });

  $("#permalink").click(function () {
    const $temp = $("<input>");
    $("body").append($temp);
    $temp.val(page.link).select();
    document.execCommand("copy");
    $temp.remove();
    notify("Copied to clipboard", "warning", 4000);
  });

  $("#regenerate").click(function () {
    if (!confirm("Are you sure you want to regenerate?")) return;
    $.ajax({
      type: "put",
      url: "/files/regenerate/" + page.id,
      headers: { "X-CSRF-Token": window.CSRF_TOKEN },
      data: { shares: $("#shares").val() },
    })
      .then(function () {
        location.reload();
      })
      .fail(showError);
  });

  $("#delete").click(function () {
    if (!confirm("Are you sure you want to delete?")) return;
    $.ajax({
      type: "delete",
      url: "/files/" + page.id,
      headers: { "X-CSRF-Token": window.CSRF_TOKEN },
    })
      .then(function () {
        location.assign("/home");
      })
      .fail(showError);
  });
});
