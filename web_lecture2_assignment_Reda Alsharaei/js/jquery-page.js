$(document).ready(function () {
  $("#textAction").click(function () {
    $("#sampleText").text("تم تغيير النص بنجاح باستخدام jQuery!");
  });

  $("#htmlAction").click(function () {
    $("#sampleText").html("تمت إضافة <u>تنسيقات HTML</u> و<strong>نص عريض</strong> بنجاح.");
  });

  $("#classAction").click(function () {
    $("#sampleText").toggleClass("sample-highlight");
  });

  $("#cssAction").click(function () {
    $("#sampleText").css({
      "color": "#c45d70",
      "font-size": "19px",
      "font-weight": "900"
    });
  });

  $("#hideAction").click(function () {
    $("#effectBox").hide(400);
  });

  $("#showAction").click(function () {
    $("#effectBox").show(400);
  });

  $("#fadeAction").click(function () {
    $("#effectBox").fadeToggle(500);
  });

  $("#slideAction").click(function () {
    $("#effectBox").slideToggle(500);
  });

  $("#liveName").on("keyup", function () {
    const typedName = $(this).val();
    $("#liveResult").text(typedName.trim() ? typedName : "بانتظار الكتابة...");
  });

  $("#liveName").focus(function () {
    $(this).css("background-color", "#fff9e9");
  });

  $("#liveName").blur(function () {
    $(this).css("background-color", "#ffffff");
  });

  $("#addMember").click(function () {
    const memberName = $("#newMember").val().trim();

    if (memberName === "") {
      $("#memberMessage").text("اكتبي اسمًا أولًا لإضافته إلى القائمة.");
      return;
    }

    const newRow = $("<li>");
    const nameLabel = $("<span>").text(memberName);
    const removeButton = $("<button>", {
      "class": "delete-member",
      "type": "button",
      "text": "حذف"
    });

    newRow.append(nameLabel, removeButton);
    $("#memberList").append(newRow);
    $("#newMember").val("");
    $("#memberMessage").text("تمت إضافة الاسم إلى القائمة.");
  });

  $("#newMember").on("keyup", function (event) {
    if (event.key === "Enter") {
      $("#addMember").click();
    }
  });

  $("#memberList").on("click", ".delete-member", function () {
    $(this).parent().fadeOut(250, function () {
      $(this).remove();
      $("#memberMessage").text("تم حذف العنصر من القائمة.");
    });
  });
});
