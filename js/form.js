/* ============================================================
   红韵文创 · 表单验证 form.js
   功能：定制咨询表单的前端校验（姓名/手机号/邮箱/单选/描述）
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('consultForm');
  if (!form) return;

  function setErr(id, text) {
    document.getElementById(id).textContent = text;
  }

  function validName() {
    var v = form.name.value.trim();
    if (v.length < 2) { setErr('err-name', '请输入至少 2 个字的姓名'); return false; }
    setErr('err-name', ''); return true;
  }

  function validTel() {
    var v = form.tel.value.trim();
    if (!/^1[3-9]\d{9}$/.test(v)) { setErr('err-tel', '请输入正确的 11 位手机号码'); return false; }
    setErr('err-tel', ''); return true;
  }

  function validEmail() {
    var v = form.email.value.trim();
    if (!/^[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(v)) { setErr('err-email', '请输入正确的邮箱地址'); return false; }
    setErr('err-email', ''); return true;
  }

  function validType() {
    var checked = form.querySelector('input[name="type"]:checked');
    if (!checked) { setErr('err-type', '请选择咨询类型'); return false; }
    setErr('err-type', ''); return true;
  }

  function validMsg() {
    var v = form.msg.value.trim();
    if (v.length < 10) { setErr('err-msg', '需求描述不少于 10 个字'); return false; }
    setErr('err-msg', ''); return true;
  }

  /* 输入时即时校验，提升体验 */
  form.name.addEventListener('input', validName);
  form.tel.addEventListener('input', validTel);
  form.email.addEventListener('input', validEmail);
  form.msg.addEventListener('input', validMsg);
  form.querySelectorAll('input[name="type"]').forEach(function (r) {
    r.addEventListener('change', validType);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = validName() & validTel() & validEmail() & validType() & validMsg();
    if (!ok) return;

    /* 校验通过：展示成功提示并清空表单 */
    document.getElementById('formOk').classList.add('show');
    form.reset();
    setTimeout(function () {
      document.getElementById('formOk').classList.remove('show');
    }, 5000);
  });
});
