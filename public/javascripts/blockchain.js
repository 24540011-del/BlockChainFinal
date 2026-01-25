/////////////////////////
// global variable setup
/////////////////////////

// Miner config
var MINER_REWARD = 50;
var minerBalance = 0;

// Điều kiện PoW: hash bắt đầu đúng "0011"
var POW_PREFIX = "0011";

// giới hạn nonce để tránh chạy quá lâu
var maximumNonce = 2000000;

//tính mã băm SHA-256 từ dữ liệu của block 
//sau đó trả về kết quả chuỗi string
function sha256(block, chain) {
  return CryptoJS.SHA256(getText(block, chain)).toString();
}

//Kiểm tra hash có hợp lệ hay không
function isValidHash(hash) {
  return hash.substr(0, POW_PREFIX.length) === POW_PREFIX;
}

function updateMinerBalanceUI() {
  if ($("#minerBalance").length) {
    $("#minerBalance").text(minerBalance);
  }
}
//cập nhật trạng thái block trên UI
function updateState(block, chain) {
  var hash = $('#block' + block + 'chain' + chain + 'hash').val();

  if (isValidHash(hash)) {
    $('#block' + block + 'chain' + chain + 'well')
      .removeClass('well-error')
      .addClass('well-success');
  } else {
    $('#block' + block + 'chain' + chain + 'well')
      .removeClass('well-success')
      .addClass('well-error');
  }
}

function updateHash(block, chain) {
  $('#block' + block + 'chain' + chain + 'hash').val(sha256(block, chain));
  updateState(block, chain);
}

function updateChain(block, chain) {
  for (var x = block; x <= 5; x++) {
    if (x > 1) {
      $('#block' + x + 'chain' + chain + 'previous')
        .val($('#block' + (x - 1).toString() + 'chain' + chain + 'hash').val());
    }
    updateHash(x, chain);
  }
}

// mine function
function mine(block, chain, isChain) {
  for (var x = 0; x <= maximumNonce; x++) {
    $('#block' + block + 'chain' + chain + 'nonce').val(x);

    var hash = sha256(block, chain);
    $('#block' + block + 'chain' + chain + 'hash').val(hash);

    if (isValidHash(hash)) {
      if (isChain) {
        updateChain(block, chain);
      } else {
        updateState(block, chain);
      }

      // reward miner
      minerBalance += MINER_REWARD;
      updateMinerBalanceUI();

      alert("⛏ Mined success! SYSTEM → MINER reward +" + MINER_REWARD + " coins");

      break;
    }
  }
}
