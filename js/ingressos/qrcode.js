// Gerador QR Code de Kazuhiko Arase (MIT), adaptado para navegador.
// Nesta etapa, chama (function () { const modulos = { 'QR8bitByte': function(module, exports, require) { var QRMode = require('./QRMode'); functio.
(function () {
    // Define modulos: monta um objeto com 'QR8bitByte', 'QRBitBuffer', 'QRErrorCorrectLevel', 'QRMaskPattern', 'QRMath', 'QRMode', 'QRPolynomial', 'QRRSBlock', 'Q
    const modulos = {
'QR8bitByte': function(module, exports, require) {
// Define QRMode: carrega um módulo com './QRMode'
var QRMode = require('./QRMode');

// Define QR8bitByte; recebe data e executa as etapas abaixo.
function QR8bitByte(data) {
	// Atualiza this.mode (=) com QRMode.MODE_8BIT_BYTE.
	this.mode = QRMode.MODE_8BIT_BYTE;
	// Atualiza this.data (=) com data.
	this.data = data;
}

// Atualiza QR8bitByte.prototype (=) com monta um objeto com getLength, write.
QR8bitByte.prototype = {

	getLength : function() {
		// Encerra a função e devolve o resultado de this.data.length.
		return this.data.length;
	},
	
	write : function(buffer) {
		// Repete o bloco: inicialização var i = 0, condição i < this.data.length e atualização i++.
		for (var i = 0; i < this.data.length; i++) {
			// not JIS ...
			// Nesta etapa, chama buffer.put com this.data.charCodeAt(i), 8.
			buffer.put(this.data.charCodeAt(i), 8);
		}
	}
};

// Atualiza module.exports (=) com QR8bitByte.
module.exports = QR8bitByte;

},
'QRBitBuffer': function(module, exports, require) {
// Define QRBitBuffer; recebe nenhum parâmetro e executa as etapas abaixo.
function QRBitBuffer() {
	// Atualiza this.buffer (=) com monta uma lista com 0 item(ns).
	this.buffer = [];
	// Atualiza this.length (=) com 0.
	this.length = 0;
}

// Atualiza QRBitBuffer.prototype (=) com monta um objeto com get, put, getLengthInBits, putBit.
QRBitBuffer.prototype = {

	get : function(index) {
		// Define bufIndex: chama Math.floor com index / 8
		var bufIndex = Math.floor(index / 8);
		// Encerra a função e devolve o resultado de avalia ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1.
		return ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
	},
	
	put : function(num, length) {
		// Repete o bloco: inicialização var i = 0, condição i < length e atualização i++.
		for (var i = 0; i < length; i++) {
			// Nesta etapa, chama this.putBit com ( (num >>> (length - i - 1) ) & 1) == 1.
			this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
		}
	},
	
	getLengthInBits : function() {
		// Encerra a função e devolve o resultado de this.length.
		return this.length;
	},
	
	putBit : function(bit) {
	
		// Define bufIndex: chama Math.floor com this.length / 8
		var bufIndex = Math.floor(this.length / 8);
		// Verifica this.buffer.length <= bufIndex; executa este ramo somente se a condição for verdadeira.
		if (this.buffer.length <= bufIndex) {
			// Nesta etapa, acrescenta um item à lista com 0.
			this.buffer.push(0);
		}
	
		// Verifica bit; executa este ramo somente se a condição for verdadeira.
		if (bit) {
			// Atualiza this.buffer[bufIndex] (|=) com (0x80 >>> (this.length % 8) ).
			this.buffer[bufIndex] |= (0x80 >>> (this.length % 8) );
		}
	
		// Nesta etapa, this.length++.
		this.length++;
	}
};

// Atualiza module.exports (=) com QRBitBuffer.
module.exports = QRBitBuffer;

},
'QRErrorCorrectLevel': function(module, exports, require) {
// Atualiza module.exports (=) com monta um objeto com L, M, Q, H.
module.exports = {
	L : 1,
	M : 0,
	Q : 3,
	H : 2
};


},
'QRMaskPattern': function(module, exports, require) {
// Atualiza module.exports (=) com monta um objeto com PATTERN000, PATTERN001, PATTERN010, PATTERN011, PATTERN100, PATTERN101, PATTERN110, PATTERN111.
module.exports = {
	PATTERN000 : 0,
	PATTERN001 : 1,
	PATTERN010 : 2,
	PATTERN011 : 3,
	PATTERN100 : 4,
	PATTERN101 : 5,
	PATTERN110 : 6,
	PATTERN111 : 7
};

},
'QRMath': function(module, exports, require) {
// Define QRMath: monta um objeto com glog, gexp, EXP_TABLE, LOG_TABLE
var QRMath = {

	glog : function(n) {
	
		// Verifica n < 1; executa este ramo somente se a condição for verdadeira.
		if (n < 1) {
			// Interrompe o fluxo lançando new Error("glog(" + n + ")").
			throw new Error("glog(" + n + ")");
		}
		
		// Encerra a função e devolve o resultado de QRMath.LOG_TABLE[n].
		return QRMath.LOG_TABLE[n];
	},
	
	gexp : function(n) {
	
		// Controla a repetição pela condição n < 0.
		while (n < 0) {
			// Atualiza n (+=) com 255.
			n += 255;
		}
	
		// Controla a repetição pela condição n >= 256.
		while (n >= 256) {
			// Atualiza n (-=) com 255.
			n -= 255;
		}
	
		// Encerra a função e devolve o resultado de QRMath.EXP_TABLE[n].
		return QRMath.EXP_TABLE[n];
	},
	
	EXP_TABLE : new Array(256),
	
	LOG_TABLE : new Array(256)

};
	
// Repete o bloco: inicialização var i = 0, condição i < 8 e atualização i++.
for (var i = 0; i < 8; i++) {
	// Atualiza QRMath.EXP_TABLE[i] (=) com avalia 1 << i.
	QRMath.EXP_TABLE[i] = 1 << i;
}
// Repete o bloco: inicialização var i = 8, condição i < 256 e atualização i++.
for (var i = 8; i < 256; i++) {
	// Atualiza QRMath.EXP_TABLE[i] (=) com avalia QRMath.EXP_TABLE[i - 4] ^ QRMath.EXP_TABLE[i - 5] ^ QRMath.EXP_TABLE[i - 6] ^ QRMath.EXP_TABLE[i - 8].
	QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4]
		^ QRMath.EXP_TABLE[i - 5]
		^ QRMath.EXP_TABLE[i - 6]
		^ QRMath.EXP_TABLE[i - 8];
}
// Repete o bloco: inicialização var i = 0, condição i < 255 e atualização i++.
for (var i = 0; i < 255; i++) {
	// Atualiza QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] (=) com i.
	QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] = i;
}

// Atualiza module.exports (=) com QRMath.
module.exports = QRMath;

},
'QRMode': function(module, exports, require) {
// Atualiza module.exports (=) com monta um objeto com MODE_NUMBER, MODE_ALPHA_NUM, MODE_8BIT_BYTE, MODE_KANJI.
module.exports = {
    MODE_NUMBER :       1 << 0,
    MODE_ALPHA_NUM :    1 << 1,
    MODE_8BIT_BYTE :    1 << 2,
    MODE_KANJI :        1 << 3
};

},
'QRPolynomial': function(module, exports, require) {
// Define QRMath: carrega um módulo com './QRMath'
var QRMath = require('./QRMath');

// Define QRPolynomial; recebe num, shift e executa as etapas abaixo.
function QRPolynomial(num, shift) {
	// Verifica num.length === undefined; executa este ramo somente se a condição for verdadeira.
	if (num.length === undefined) {
		// Interrompe o fluxo lançando new Error(num.length + "/" + shift).
		throw new Error(num.length + "/" + shift);
	}

	// Define offset: 0
	var offset = 0;

	// Controla a repetição pela condição offset < num.length && num[offset] === 0.
	while (offset < num.length && num[offset] === 0) {
		// Nesta etapa, offset++.
		offset++;
	}

	// Atualiza this.num (=) com new Array(num.length - offset + shift).
	this.num = new Array(num.length - offset + shift);
	// Repete o bloco: inicialização var i = 0, condição i < num.length - offset e atualização i++.
	for (var i = 0; i < num.length - offset; i++) {
		// Atualiza this.num[i] (=) com num[i + offset].
		this.num[i] = num[i + offset];
	}
}

// Atualiza QRPolynomial.prototype (=) com monta um objeto com get, getLength, multiply, mod.
QRPolynomial.prototype = {

	get : function(index) {
		// Encerra a função e devolve o resultado de this.num[index].
		return this.num[index];
	},
	
	getLength : function() {
		// Encerra a função e devolve o resultado de this.num.length.
		return this.num.length;
	},
	
	multiply : function(e) {
	
		// Define num: new Array(this.getLength() + e.getLength() - 1)
		var num = new Array(this.getLength() + e.getLength() - 1);
	
		// Repete o bloco: inicialização var i = 0, condição i < this.getLength() e atualização i++.
		for (var i = 0; i < this.getLength(); i++) {
			// Repete o bloco: inicialização var j = 0, condição j < e.getLength() e atualização j++.
			for (var j = 0; j < e.getLength(); j++) {
				// Atualiza num[i + j] (^=) com chama QRMath.gexp com QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ).
				num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ) );
			}
		}
	
		// Encerra a função e devolve o resultado de new QRPolynomial(num, 0).
		return new QRPolynomial(num, 0);
	},
	
	mod : function(e) {
	
		// Verifica this.getLength() - e.getLength() < 0; executa este ramo somente se a condição for verdadeira.
		if (this.getLength() - e.getLength() < 0) {
			// Encerra a função e devolve o resultado de this.
			return this;
		}
	
		// Define ratio: avalia QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) )
		var ratio = QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) );
	
		// Define num: new Array(this.getLength() )
		var num = new Array(this.getLength() );
		
		// Repete o bloco: inicialização var i = 0, condição i < this.getLength() e atualização i++.
		for (var i = 0; i < this.getLength(); i++) {
			// Atualiza num[i] (=) com chama this.get com i.
			num[i] = this.get(i);
		}
		
		// Repete o bloco: inicialização var x = 0, condição x < e.getLength() e atualização x++.
		for (var x = 0; x < e.getLength(); x++) {
			// Atualiza num[x] (^=) com chama QRMath.gexp com QRMath.glog(e.get(x) ) + ratio.
			num[x] ^= QRMath.gexp(QRMath.glog(e.get(x) ) + ratio);
		}
	
		// recursive call
		// Encerra a função e devolve o resultado de chama new QRPolynomial(num, 0).mod com e.
		return new QRPolynomial(num, 0).mod(e);
	}
};

// Atualiza module.exports (=) com QRPolynomial.
module.exports = QRPolynomial;

},
'QRRSBlock': function(module, exports, require) {
// Define QRErrorCorrectLevel: carrega um módulo com './QRErrorCorrectLevel'
var QRErrorCorrectLevel = require('./QRErrorCorrectLevel');

// Define QRRSBlock; recebe totalCount, dataCount e executa as etapas abaixo.
function QRRSBlock(totalCount, dataCount) {
	// Atualiza this.totalCount (=) com totalCount.
	this.totalCount = totalCount;
	// Atualiza this.dataCount (=) com dataCount.
	this.dataCount  = dataCount;
}

// Atualiza QRRSBlock.RS_BLOCK_TABLE (=) com monta uma lista com 160 item(ns).
QRRSBlock.RS_BLOCK_TABLE = [

	// L
	// M
	// Q
	// H

	// 1
	[1, 26, 19],
	[1, 26, 16],
	[1, 26, 13],
	[1, 26, 9],
	
	// 2
	[1, 44, 34],
	[1, 44, 28],
	[1, 44, 22],
	[1, 44, 16],

	// 3
	[1, 70, 55],
	[1, 70, 44],
	[2, 35, 17],
	[2, 35, 13],

	// 4		
	[1, 100, 80],
	[2, 50, 32],
	[2, 50, 24],
	[4, 25, 9],
	
	// 5
	[1, 134, 108],
	[2, 67, 43],
	[2, 33, 15, 2, 34, 16],
	[2, 33, 11, 2, 34, 12],
	
	// 6
	[2, 86, 68],
	[4, 43, 27],
	[4, 43, 19],
	[4, 43, 15],
	
	// 7		
	[2, 98, 78],
	[4, 49, 31],
	[2, 32, 14, 4, 33, 15],
	[4, 39, 13, 1, 40, 14],
	
	// 8
	[2, 121, 97],
	[2, 60, 38, 2, 61, 39],
	[4, 40, 18, 2, 41, 19],
	[4, 40, 14, 2, 41, 15],
	
	// 9
	[2, 146, 116],
	[3, 58, 36, 2, 59, 37],
	[4, 36, 16, 4, 37, 17],
	[4, 36, 12, 4, 37, 13],
	
	// 10		
	[2, 86, 68, 2, 87, 69],
	[4, 69, 43, 1, 70, 44],
	[6, 43, 19, 2, 44, 20],
	[6, 43, 15, 2, 44, 16],

	// 11
	[4, 101, 81],
	[1, 80, 50, 4, 81, 51],
	[4, 50, 22, 4, 51, 23],
	[3, 36, 12, 8, 37, 13],

	// 12
	[2, 116, 92, 2, 117, 93],
	[6, 58, 36, 2, 59, 37],
	[4, 46, 20, 6, 47, 21],
	[7, 42, 14, 4, 43, 15],

	// 13
	[4, 133, 107],
	[8, 59, 37, 1, 60, 38],
	[8, 44, 20, 4, 45, 21],
	[12, 33, 11, 4, 34, 12],

	// 14
	[3, 145, 115, 1, 146, 116],
	[4, 64, 40, 5, 65, 41],
	[11, 36, 16, 5, 37, 17],
	[11, 36, 12, 5, 37, 13],

	// 15
	[5, 109, 87, 1, 110, 88],
	[5, 65, 41, 5, 66, 42],
	[5, 54, 24, 7, 55, 25],
	[11, 36, 12],

	// 16
	[5, 122, 98, 1, 123, 99],
	[7, 73, 45, 3, 74, 46],
	[15, 43, 19, 2, 44, 20],
	[3, 45, 15, 13, 46, 16],

	// 17
	[1, 135, 107, 5, 136, 108],
	[10, 74, 46, 1, 75, 47],
	[1, 50, 22, 15, 51, 23],
	[2, 42, 14, 17, 43, 15],

	// 18
	[5, 150, 120, 1, 151, 121],
	[9, 69, 43, 4, 70, 44],
	[17, 50, 22, 1, 51, 23],
	[2, 42, 14, 19, 43, 15],

	// 19
	[3, 141, 113, 4, 142, 114],
	[3, 70, 44, 11, 71, 45],
	[17, 47, 21, 4, 48, 22],
	[9, 39, 13, 16, 40, 14],

	// 20
	[3, 135, 107, 5, 136, 108],
	[3, 67, 41, 13, 68, 42],
	[15, 54, 24, 5, 55, 25],
	[15, 43, 15, 10, 44, 16],

	// 21
	[4, 144, 116, 4, 145, 117],
	[17, 68, 42],
	[17, 50, 22, 6, 51, 23],
	[19, 46, 16, 6, 47, 17],

	// 22
	[2, 139, 111, 7, 140, 112],
	[17, 74, 46],
	[7, 54, 24, 16, 55, 25],
	[34, 37, 13],

	// 23
	[4, 151, 121, 5, 152, 122],
	[4, 75, 47, 14, 76, 48],
	[11, 54, 24, 14, 55, 25],
	[16, 45, 15, 14, 46, 16],

	// 24
	[6, 147, 117, 4, 148, 118],
	[6, 73, 45, 14, 74, 46],
	[11, 54, 24, 16, 55, 25],
	[30, 46, 16, 2, 47, 17],

	// 25
	[8, 132, 106, 4, 133, 107],
	[8, 75, 47, 13, 76, 48],
	[7, 54, 24, 22, 55, 25],
	[22, 45, 15, 13, 46, 16],

	// 26
	[10, 142, 114, 2, 143, 115],
	[19, 74, 46, 4, 75, 47],
	[28, 50, 22, 6, 51, 23],
	[33, 46, 16, 4, 47, 17],

	// 27
	[8, 152, 122, 4, 153, 123],
	[22, 73, 45, 3, 74, 46],
	[8, 53, 23, 26, 54, 24],
	[12, 45, 15, 28, 46, 16],

	// 28
	[3, 147, 117, 10, 148, 118],
	[3, 73, 45, 23, 74, 46],
	[4, 54, 24, 31, 55, 25],
	[11, 45, 15, 31, 46, 16],

	// 29
	[7, 146, 116, 7, 147, 117],
	[21, 73, 45, 7, 74, 46],
	[1, 53, 23, 37, 54, 24],
	[19, 45, 15, 26, 46, 16],

	// 30
	[5, 145, 115, 10, 146, 116],
	[19, 75, 47, 10, 76, 48],
	[15, 54, 24, 25, 55, 25],
	[23, 45, 15, 25, 46, 16],

	// 31
	[13, 145, 115, 3, 146, 116],
	[2, 74, 46, 29, 75, 47],
	[42, 54, 24, 1, 55, 25],
	[23, 45, 15, 28, 46, 16],

	// 32
	[17, 145, 115],
	[10, 74, 46, 23, 75, 47],
	[10, 54, 24, 35, 55, 25],
	[19, 45, 15, 35, 46, 16],

	// 33
	[17, 145, 115, 1, 146, 116],
	[14, 74, 46, 21, 75, 47],
	[29, 54, 24, 19, 55, 25],
	[11, 45, 15, 46, 46, 16],

	// 34
	[13, 145, 115, 6, 146, 116],
	[14, 74, 46, 23, 75, 47],
	[44, 54, 24, 7, 55, 25],
	[59, 46, 16, 1, 47, 17],

	// 35
	[12, 151, 121, 7, 152, 122],
	[12, 75, 47, 26, 76, 48],
	[39, 54, 24, 14, 55, 25],
	[22, 45, 15, 41, 46, 16],

	// 36
	[6, 151, 121, 14, 152, 122],
	[6, 75, 47, 34, 76, 48],
	[46, 54, 24, 10, 55, 25],
	[2, 45, 15, 64, 46, 16],

	// 37
	[17, 152, 122, 4, 153, 123],
	[29, 74, 46, 14, 75, 47],
	[49, 54, 24, 10, 55, 25],
	[24, 45, 15, 46, 46, 16],

	// 38
	[4, 152, 122, 18, 153, 123],
	[13, 74, 46, 32, 75, 47],
	[48, 54, 24, 14, 55, 25],
	[42, 45, 15, 32, 46, 16],

	// 39
	[20, 147, 117, 4, 148, 118],
	[40, 75, 47, 7, 76, 48],
	[43, 54, 24, 22, 55, 25],
	[10, 45, 15, 67, 46, 16],

	// 40
	[19, 148, 118, 6, 149, 119],
	[18, 75, 47, 31, 76, 48],
	[34, 54, 24, 34, 55, 25],
	[20, 45, 15, 61, 46, 16]
];

// Atualiza QRRSBlock.getRSBlocks (=) com define uma função executada quando chamada.
QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
	
	// Define rsBlock: chama QRRSBlock.getRsBlockTable com typeNumber, errorCorrectLevel
	var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
	
	// Verifica rsBlock === undefined; executa este ramo somente se a condição for verdadeira.
	if (rsBlock === undefined) {
		// Interrompe o fluxo lançando new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel).
		throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
	}

	// Define length: avalia rsBlock.length / 3
	var length = rsBlock.length / 3;
	
	// Define list: monta uma lista com 0 item(ns)
	var list = [];
	
	// Repete o bloco: inicialização var i = 0, condição i < length e atualização i++.
	for (var i = 0; i < length; i++) {

		// Define count: rsBlock[i * 3 + 0]
		var count = rsBlock[i * 3 + 0];
		// Define totalCount: rsBlock[i * 3 + 1]
		var totalCount = rsBlock[i * 3 + 1];
		// Define dataCount: rsBlock[i * 3 + 2]
		var dataCount  = rsBlock[i * 3 + 2];

		// Repete o bloco: inicialização var j = 0, condição j < count e atualização j++.
		for (var j = 0; j < count; j++) {
			// Nesta etapa, acrescenta um item à lista com new QRRSBlock(totalCount, dataCount).
			list.push(new QRRSBlock(totalCount, dataCount) );	
		}
	}
	
	// Encerra a função e devolve o resultado de list.
	return list;
};

// Atualiza QRRSBlock.getRsBlockTable (=) com define uma função executada quando chamada.
QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {

	// Seleciona o ramo correspondente ao valor de errorCorrectLevel.
	switch(errorCorrectLevel) {
	case QRErrorCorrectLevel.L :
		// Encerra a função e devolve o resultado de QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0].
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
	case QRErrorCorrectLevel.M :
		// Encerra a função e devolve o resultado de QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1].
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
	case QRErrorCorrectLevel.Q :
		// Encerra a função e devolve o resultado de QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2].
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
	case QRErrorCorrectLevel.H :
		// Encerra a função e devolve o resultado de QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3].
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
	default :
		// Encerra a função e devolve o resultado de undefined.
		return undefined;
	}
};

// Atualiza module.exports (=) com QRRSBlock.
module.exports = QRRSBlock;

},
'QRUtil': function(module, exports, require) {
// Define QRMode: carrega um módulo com './QRMode'
var QRMode = require('./QRMode');
// Define QRPolynomial: carrega um módulo com './QRPolynomial'
var QRPolynomial = require('./QRPolynomial');
// Define QRMath: carrega um módulo com './QRMath'
var QRMath = require('./QRMath');
// Define QRMaskPattern: carrega um módulo com './QRMaskPattern'
var QRMaskPattern = require('./QRMaskPattern');

// Define QRUtil: monta um objeto com PATTERN_POSITION_TABLE, G15, G18, G15_MASK, getBCHTypeInfo, getBCHTypeNumber, getBCHDigit, getPatternPosition, getMask, 
var QRUtil = {

    PATTERN_POSITION_TABLE : [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],        
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
    ],

    G15 : (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
    G18 : (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
    G15_MASK : (1 << 14) | (1 << 12) | (1 << 10)    | (1 << 4) | (1 << 1),

    getBCHTypeInfo : function(data) {
        // Define d: avalia data << 10
        var d = data << 10;
        // Controla a repetição pela condição QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0.
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
            // Atualiza d (^=) com (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) ).
            d ^= (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) );    
        }
        // Encerra a função e devolve o resultado de avalia ( (data << 10) | d) ^ QRUtil.G15_MASK.
        return ( (data << 10) | d) ^ QRUtil.G15_MASK;
    },

    getBCHTypeNumber : function(data) {
        // Define d: avalia data << 12
        var d = data << 12;
        // Controla a repetição pela condição QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0.
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
            // Atualiza d (^=) com (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) ).
            d ^= (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) );    
        }
        // Encerra a função e devolve o resultado de avalia (data << 12) | d.
        return (data << 12) | d;
    },

    getBCHDigit : function(data) {

        // Define digit: 0
        var digit = 0;

        // Controla a repetição pela condição data !== 0.
        while (data !== 0) {
            // Nesta etapa, digit++.
            digit++;
            // Atualiza data (>>>=) com 1.
            data >>>= 1;
        }

        // Encerra a função e devolve o resultado de digit.
        return digit;
    },

    getPatternPosition : function(typeNumber) {
        // Encerra a função e devolve o resultado de QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1].
        return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
    },

    getMask : function(maskPattern, i, j) {
        
        // Seleciona o ramo correspondente ao valor de maskPattern.
        switch (maskPattern) {
            
        case QRMaskPattern.PATTERN000 : return (i + j) % 2 === 0;
        case QRMaskPattern.PATTERN001 : return i % 2 === 0;
        case QRMaskPattern.PATTERN010 : return j % 3 === 0;
        case QRMaskPattern.PATTERN011 : return (i + j) % 3 === 0;
        case QRMaskPattern.PATTERN100 : return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 === 0;
        case QRMaskPattern.PATTERN101 : return (i * j) % 2 + (i * j) % 3 === 0;
        case QRMaskPattern.PATTERN110 : return ( (i * j) % 2 + (i * j) % 3) % 2 === 0;
        case QRMaskPattern.PATTERN111 : return ( (i * j) % 3 + (i + j) % 2) % 2 === 0;

        default :
            // Interrompe o fluxo lançando new Error("bad maskPattern:" + maskPattern).
            throw new Error("bad maskPattern:" + maskPattern);
        }
    },

    getErrorCorrectPolynomial : function(errorCorrectLength) {

        // Define a: new QRPolynomial([1], 0)
        var a = new QRPolynomial([1], 0);

        // Repete o bloco: inicialização var i = 0, condição i < errorCorrectLength e atualização i++.
        for (var i = 0; i < errorCorrectLength; i++) {
            // Atualiza a (=) com chama a.multiply com new QRPolynomial([1, QRMath.gexp(i)], 0).
            a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0) );
        }

        // Encerra a função e devolve o resultado de a.
        return a;
    },

    getLengthInBits : function(mode, type) {

        // Verifica 1 <= type && type < 10; executa este ramo somente se a condição for verdadeira.
        if (1 <= type && type < 10) {

            // 1 - 9

            // Seleciona o ramo correspondente ao valor de mode.
            switch(mode) {
            case QRMode.MODE_NUMBER     : return 10;
            case QRMode.MODE_ALPHA_NUM  : return 9;
            case QRMode.MODE_8BIT_BYTE  : return 8;
            case QRMode.MODE_KANJI      : return 8;
            default :
                // Interrompe o fluxo lançando new Error("mode:" + mode).
                throw new Error("mode:" + mode);
            }

        } else if (type < 27) {

            // 10 - 26

            // Seleciona o ramo correspondente ao valor de mode.
            switch(mode) {
            case QRMode.MODE_NUMBER     : return 12;
            case QRMode.MODE_ALPHA_NUM  : return 11;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 10;
            default :
                // Interrompe o fluxo lançando new Error("mode:" + mode).
                throw new Error("mode:" + mode);
            }

        } else if (type < 41) {

            // 27 - 40

            // Seleciona o ramo correspondente ao valor de mode.
            switch(mode) {
            case QRMode.MODE_NUMBER     : return 14;
            case QRMode.MODE_ALPHA_NUM  : return 13;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 12;
            default :
                // Interrompe o fluxo lançando new Error("mode:" + mode).
                throw new Error("mode:" + mode);
            }

        } else {
            // Interrompe o fluxo lançando new Error("type:" + type).
            throw new Error("type:" + type);
        }
    },

    getLostPoint : function(qrCode) {
        
        // Define moduleCount: chama qrCode.getModuleCount
        var moduleCount = qrCode.getModuleCount();
        // Define lostPoint: 0
        var lostPoint = 0;
        // Define row: 0
        var row = 0; 
        // Define col: 0
        var col = 0;

        
        // LEVEL1
        
        // Repete o bloco: inicialização row = 0, condição row < moduleCount e atualização row++.
        for (row = 0; row < moduleCount; row++) {

            // Repete o bloco: inicialização col = 0, condição col < moduleCount e atualização col++.
            for (col = 0; col < moduleCount; col++) {

                // Define sameCount: 0
                var sameCount = 0;
                // Define dark: chama qrCode.isDark com row, col
                var dark = qrCode.isDark(row, col);

                // Repete o bloco: inicialização var r = -1, condição r <= 1 e atualização r++.
                for (var r = -1; r <= 1; r++) {

                    // Verifica row + r < 0 || moduleCount <= row + r; executa este ramo somente se a condição for verdadeira.
                    if (row + r < 0 || moduleCount <= row + r) {
                        // Avança para a próxima iteração do laço.
                        continue;
                    }

                    // Repete o bloco: inicialização var c = -1, condição c <= 1 e atualização c++.
                    for (var c = -1; c <= 1; c++) {

                        // Verifica col + c < 0 || moduleCount <= col + c; executa este ramo somente se a condição for verdadeira.
                        if (col + c < 0 || moduleCount <= col + c) {
                            // Avança para a próxima iteração do laço.
                            continue;
                        }

                        // Verifica r === 0 && c === 0; executa este ramo somente se a condição for verdadeira.
                        if (r === 0 && c === 0) {
                            // Avança para a próxima iteração do laço.
                            continue;
                        }

                        // Verifica dark === qrCode.isDark(row + r, col + c); executa este ramo somente se a condição for verdadeira.
                        if (dark === qrCode.isDark(row + r, col + c) ) {
                            // Nesta etapa, sameCount++.
                            sameCount++;
                        }
                    }
                }

                // Verifica sameCount > 5; executa este ramo somente se a condição for verdadeira.
                if (sameCount > 5) {
                    // Atualiza lostPoint (+=) com (3 + sameCount - 5).
                    lostPoint += (3 + sameCount - 5);
                }
            }
        }

        // LEVEL2

        // Repete o bloco: inicialização row = 0, condição row < moduleCount - 1 e atualização row++.
        for (row = 0; row < moduleCount - 1; row++) {
            // Repete o bloco: inicialização col = 0, condição col < moduleCount - 1 e atualização col++.
            for (col = 0; col < moduleCount - 1; col++) {
                // Define count: 0
                var count = 0;
                // Verifica qrCode.isDark(row, col ); executa este ramo somente se a condição for verdadeira.
                if (qrCode.isDark(row,     col    ) ) count++;
                // Verifica qrCode.isDark(row + 1, col ); executa este ramo somente se a condição for verdadeira.
                if (qrCode.isDark(row + 1, col    ) ) count++;
                // Verifica qrCode.isDark(row, col + 1); executa este ramo somente se a condição for verdadeira.
                if (qrCode.isDark(row,     col + 1) ) count++;
                // Verifica qrCode.isDark(row + 1, col + 1); executa este ramo somente se a condição for verdadeira.
                if (qrCode.isDark(row + 1, col + 1) ) count++;
                // Verifica count === 0 || count === 4; executa este ramo somente se a condição for verdadeira.
                if (count === 0 || count === 4) {
                    // Atualiza lostPoint (+=) com 3.
                    lostPoint += 3;
                }
            }
        }

        // LEVEL3

        // Repete o bloco: inicialização row = 0, condição row < moduleCount e atualização row++.
        for (row = 0; row < moduleCount; row++) {
            // Repete o bloco: inicialização col = 0, condição col < moduleCount - 6 e atualização col++.
            for (col = 0; col < moduleCount - 6; col++) {
                // Verifica qrCode.isDark(row, col) && !qrCode.isDark(row, col + 1) && qrCode.isDark(row, col + 2) && qrCode.isDark(row, col + 3) && qrCo; executa este ramo somente se a condição for verdadeira.
                if (qrCode.isDark(row, col) && 
                        !qrCode.isDark(row, col + 1) && 
                         qrCode.isDark(row, col + 2) && 
                         qrCode.isDark(row, col + 3) && 
                         qrCode.isDark(row, col + 4) && 
                        !qrCode.isDark(row, col + 5) && 
                         qrCode.isDark(row, col + 6) ) {
                    // Atualiza lostPoint (+=) com 40.
                    lostPoint += 40;
                }
            }
        }

        // Repete o bloco: inicialização col = 0, condição col < moduleCount e atualização col++.
        for (col = 0; col < moduleCount; col++) {
            // Repete o bloco: inicialização row = 0, condição row < moduleCount - 6 e atualização row++.
            for (row = 0; row < moduleCount - 6; row++) {
                // Verifica qrCode.isDark(row, col) && !qrCode.isDark(row + 1, col) && qrCode.isDark(row + 2, col) && qrCode.isDark(row + 3, col) && qrCo; executa este ramo somente se a condição for verdadeira.
                if (qrCode.isDark(row, col) &&
                        !qrCode.isDark(row + 1, col) &&
                         qrCode.isDark(row + 2, col) &&
                         qrCode.isDark(row + 3, col) &&
                         qrCode.isDark(row + 4, col) &&
                        !qrCode.isDark(row + 5, col) &&
                         qrCode.isDark(row + 6, col) ) {
                    // Atualiza lostPoint (+=) com 40.
                    lostPoint += 40;
                }
            }
        }

        // LEVEL4
        
        // Define darkCount: 0
        var darkCount = 0;

        // Repete o bloco: inicialização col = 0, condição col < moduleCount e atualização col++.
        for (col = 0; col < moduleCount; col++) {
            // Repete o bloco: inicialização row = 0, condição row < moduleCount e atualização row++.
            for (row = 0; row < moduleCount; row++) {
                // Verifica qrCode.isDark(row, col); executa este ramo somente se a condição for verdadeira.
                if (qrCode.isDark(row, col) ) {
                    // Nesta etapa, darkCount++.
                    darkCount++;
                }
            }
        }
        
        // Define ratio: avalia Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5
        var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        // Atualiza lostPoint (+=) com avalia ratio * 10.
        lostPoint += ratio * 10;

        // Encerra a função e devolve o resultado de lostPoint.
        return lostPoint;       
    }

};

// Atualiza module.exports (=) com QRUtil.
module.exports = QRUtil;

},
'index': function(module, exports, require) {
//---------------------------------------------------------------------
// QRCode for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//   http://www.opensource.org/licenses/mit-license.php
//
// The word "QR Code" is registered trademark of 
// DENSO WAVE INCORPORATED
//   http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------
// Modified to work in node for this project (and some refactoring)
//---------------------------------------------------------------------

// Define QR8bitByte: carrega um módulo com './QR8bitByte'
var QR8bitByte = require('./QR8bitByte');
// Define QRUtil: carrega um módulo com './QRUtil'
var QRUtil = require('./QRUtil');
// Define QRPolynomial: carrega um módulo com './QRPolynomial'
var QRPolynomial = require('./QRPolynomial');
// Define QRRSBlock: carrega um módulo com './QRRSBlock'
var QRRSBlock = require('./QRRSBlock');
// Define QRBitBuffer: carrega um módulo com './QRBitBuffer'
var QRBitBuffer = require('./QRBitBuffer');

// Define QRCode; recebe typeNumber, errorCorrectLevel e executa as etapas abaixo.
function QRCode(typeNumber, errorCorrectLevel) {
	// Atualiza this.typeNumber (=) com typeNumber.
	this.typeNumber = typeNumber;
	// Atualiza this.errorCorrectLevel (=) com errorCorrectLevel.
	this.errorCorrectLevel = errorCorrectLevel;
	// Atualiza this.modules (=) com null.
	this.modules = null;
	// Atualiza this.moduleCount (=) com 0.
	this.moduleCount = 0;
	// Atualiza this.dataCache (=) com null.
	this.dataCache = null;
	// Atualiza this.dataList (=) com monta uma lista com 0 item(ns).
	this.dataList = [];
}

// Atualiza QRCode.prototype (=) com monta um objeto com addData, isDark, getModuleCount, make, makeImpl, setupPositionProbePattern, getBestMaskPattern, createMovieClip, setupTi.
QRCode.prototype = {
	
	addData : function(data) {
		// Define newData: new QR8bitByte(data)
		var newData = new QR8bitByte(data);
		// Nesta etapa, acrescenta um item à lista com newData.
		this.dataList.push(newData);
		// Atualiza this.dataCache (=) com null.
		this.dataCache = null;
	},
	
	isDark : function(row, col) {
		// Verifica row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col; executa este ramo somente se a condição for verdadeira.
		if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
			// Interrompe o fluxo lançando new Error(row + "," + col).
			throw new Error(row + "," + col);
		}
		// Encerra a função e devolve o resultado de this.modules[row][col].
		return this.modules[row][col];
	},

	getModuleCount : function() {
		// Encerra a função e devolve o resultado de this.moduleCount.
		return this.moduleCount;
	},
	
	make : function() {
		// Calculate automatically typeNumber if provided is < 1
		// Verifica this.typeNumber < 1; executa este ramo somente se a condição for verdadeira.
		if (this.typeNumber < 1 ){
			// Define typeNumber: 1
			var typeNumber = 1;
			// Repete o bloco: inicialização typeNumber = 1, condição typeNumber < 40 e atualização typeNumber++.
			for (typeNumber = 1; typeNumber < 40; typeNumber++) {
				// Define rsBlocks: chama QRRSBlock.getRSBlocks com typeNumber, this.errorCorrectLevel
				var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);

				// Define buffer: new QRBitBuffer()
				var buffer = new QRBitBuffer();
				// Define totalDataCount: 0
				var totalDataCount = 0;
				// Repete o bloco: inicialização var i = 0, condição i < rsBlocks.length e atualização i++.
				for (var i = 0; i < rsBlocks.length; i++) {
					// Atualiza totalDataCount (+=) com rsBlocks[i].dataCount.
					totalDataCount += rsBlocks[i].dataCount;
				}

				// Repete o bloco: inicialização var x = 0, condição x < this.dataList.length e atualização x++.
				for (var x = 0; x < this.dataList.length; x++) {
					// Define data: this.dataList[x]
					var data = this.dataList[x];
					// Nesta etapa, chama buffer.put com data.mode, 4.
					buffer.put(data.mode, 4);
					// Nesta etapa, chama buffer.put com data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber).
					buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
					// Nesta etapa, chama data.write com buffer.
					data.write(buffer);
				}
				// Verifica buffer.getLengthInBits() <= totalDataCount * 8; executa este ramo somente se a condição for verdadeira.
				if (buffer.getLengthInBits() <= totalDataCount * 8)
					// Interrompe o laço ou a seleção atual.
					break;
			}
			// Atualiza this.typeNumber (=) com typeNumber.
			this.typeNumber = typeNumber;
		}
		// Nesta etapa, chama this.makeImpl com false, this.getBestMaskPattern().
		this.makeImpl(false, this.getBestMaskPattern() );
	},
	
	makeImpl : function(test, maskPattern) {
		
		// Atualiza this.moduleCount (=) com avalia this.typeNumber * 4 + 17.
		this.moduleCount = this.typeNumber * 4 + 17;
		// Atualiza this.modules (=) com new Array(this.moduleCount).
		this.modules = new Array(this.moduleCount);
		
		// Repete o bloco: inicialização var row = 0, condição row < this.moduleCount e atualização row++.
		for (var row = 0; row < this.moduleCount; row++) {
			
			// Atualiza this.modules[row] (=) com new Array(this.moduleCount).
			this.modules[row] = new Array(this.moduleCount);
			
			// Repete o bloco: inicialização var col = 0, condição col < this.moduleCount e atualização col++.
			for (var col = 0; col < this.moduleCount; col++) {
				// Atualiza this.modules[row][col] (=) com null.
				this.modules[row][col] = null;//(col + row) % 3;
			}
		}
	
		// Nesta etapa, chama this.setupPositionProbePattern com 0, 0.
		this.setupPositionProbePattern(0, 0);
		// Nesta etapa, chama this.setupPositionProbePattern com this.moduleCount - 7, 0.
		this.setupPositionProbePattern(this.moduleCount - 7, 0);
		// Nesta etapa, chama this.setupPositionProbePattern com 0, this.moduleCount - 7.
		this.setupPositionProbePattern(0, this.moduleCount - 7);
		// Nesta etapa, chama this.setupPositionAdjustPattern.
		this.setupPositionAdjustPattern();
		// Nesta etapa, chama this.setupTimingPattern.
		this.setupTimingPattern();
		// Nesta etapa, chama this.setupTypeInfo com test, maskPattern.
		this.setupTypeInfo(test, maskPattern);
		
		// Verifica this.typeNumber >= 7; executa este ramo somente se a condição for verdadeira.
		if (this.typeNumber >= 7) {
			// Nesta etapa, chama this.setupTypeNumber com test.
			this.setupTypeNumber(test);
		}
	
		// Verifica this.dataCache === null; executa este ramo somente se a condição for verdadeira.
		if (this.dataCache === null) {
			// Atualiza this.dataCache (=) com chama QRCode.createData com this.typeNumber, this.errorCorrectLevel, this.dataList.
			this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
		}
	
		// Nesta etapa, chama this.mapData com this.dataCache, maskPattern.
		this.mapData(this.dataCache, maskPattern);
	},

	setupPositionProbePattern : function(row, col)  {
		
		// Repete o bloco: inicialização var r = -1, condição r <= 7 e atualização r++.
		for (var r = -1; r <= 7; r++) {
			
			// Verifica row + r <= -1 || this.moduleCount <= row + r; executa este ramo somente se a condição for verdadeira.
			if (row + r <= -1 || this.moduleCount <= row + r) continue;
			
			// Repete o bloco: inicialização var c = -1, condição c <= 7 e atualização c++.
			for (var c = -1; c <= 7; c++) {
				
				// Verifica col + c <= -1 || this.moduleCount <= col + c; executa este ramo somente se a condição for verdadeira.
				if (col + c <= -1 || this.moduleCount <= col + c) continue;
				
				// Verifica (0 <= r && r <= 6 && (c === 0 || c === 6) ) || (0 <= c && c <= 6 && (r === 0 || r === 6) ) || (2 <= r && r <= 4 && 2 <= c && ; executa este ramo somente se a condição for verdadeira.
				if ( (0 <= r && r <= 6 && (c === 0 || c === 6) ) || 
                     (0 <= c && c <= 6 && (r === 0 || r === 6) ) || 
                     (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
					// Atualiza this.modules[row + r][col + c] (=) com true.
					this.modules[row + r][col + c] = true;
				} else {
					// Atualiza this.modules[row + r][col + c] (=) com false.
					this.modules[row + r][col + c] = false;
				}
			}		
		}		
	},
	
	getBestMaskPattern : function() {
	
		// Define minLostPoint: 0
		var minLostPoint = 0;
		// Define pattern: 0
		var pattern = 0;
	
		// Repete o bloco: inicialização var i = 0, condição i < 8 e atualização i++.
		for (var i = 0; i < 8; i++) {
			
			// Nesta etapa, chama this.makeImpl com true, i.
			this.makeImpl(true, i);
	
			// Define lostPoint: chama QRUtil.getLostPoint com this
			var lostPoint = QRUtil.getLostPoint(this);
	
			// Verifica i === 0 || minLostPoint > lostPoint; executa este ramo somente se a condição for verdadeira.
			if (i === 0 || minLostPoint >  lostPoint) {
				// Atualiza minLostPoint (=) com lostPoint.
				minLostPoint = lostPoint;
				// Atualiza pattern (=) com i.
				pattern = i;
			}
		}
	
		// Encerra a função e devolve o resultado de pattern.
		return pattern;
	},
	
	createMovieClip : function(target_mc, instance_name, depth) {
	
		// Define qr_mc: chama target_mc.createEmptyMovieClip com instance_name, depth
		var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
		// Define cs: 1
		var cs = 1;
	
		// Nesta etapa, chama this.make.
		this.make();

		// Repete o bloco: inicialização var row = 0, condição row < this.modules.length e atualização row++.
		for (var row = 0; row < this.modules.length; row++) {
			
			// Define y: avalia row * cs
			var y = row * cs;
			
			// Repete o bloco: inicialização var col = 0, condição col < this.modules[row].length e atualização col++.
			for (var col = 0; col < this.modules[row].length; col++) {
	
				// Define x: avalia col * cs
				var x = col * cs;
				// Define dark: this.modules[row][col]
				var dark = this.modules[row][col];
			
				// Verifica dark; executa este ramo somente se a condição for verdadeira.
				if (dark) {
					// Nesta etapa, chama qr_mc.beginFill com 0, 100.
					qr_mc.beginFill(0, 100);
					// Nesta etapa, chama qr_mc.moveTo com x, y.
					qr_mc.moveTo(x, y);
					// Nesta etapa, chama qr_mc.lineTo com x + cs, y.
					qr_mc.lineTo(x + cs, y);
					// Nesta etapa, chama qr_mc.lineTo com x + cs, y + cs.
					qr_mc.lineTo(x + cs, y + cs);
					// Nesta etapa, chama qr_mc.lineTo com x, y + cs.
					qr_mc.lineTo(x, y + cs);
					// Nesta etapa, chama qr_mc.endFill.
					qr_mc.endFill();
				}
			}
		}
		
		// Encerra a função e devolve o resultado de qr_mc.
		return qr_mc;
	},

	setupTimingPattern : function() {
		
		// Repete o bloco: inicialização var r = 8, condição r < this.moduleCount - 8 e atualização r++.
		for (var r = 8; r < this.moduleCount - 8; r++) {
			// Verifica this.modules[r][6] !== null; executa este ramo somente se a condição for verdadeira.
			if (this.modules[r][6] !== null) {
				// Avança para a próxima iteração do laço.
				continue;
			}
			// Atualiza this.modules[r][6] (=) com (r % 2 === 0).
			this.modules[r][6] = (r % 2 === 0);
		}
	
		// Repete o bloco: inicialização var c = 8, condição c < this.moduleCount - 8 e atualização c++.
		for (var c = 8; c < this.moduleCount - 8; c++) {
			// Verifica this.modules[6][c] !== null; executa este ramo somente se a condição for verdadeira.
			if (this.modules[6][c] !== null) {
				// Avança para a próxima iteração do laço.
				continue;
			}
			// Atualiza this.modules[6][c] (=) com (c % 2 === 0).
			this.modules[6][c] = (c % 2 === 0);
		}
	},
	
	setupPositionAdjustPattern : function() {
	
		// Define pos: chama QRUtil.getPatternPosition com this.typeNumber
		var pos = QRUtil.getPatternPosition(this.typeNumber);
		
		// Repete o bloco: inicialização var i = 0, condição i < pos.length e atualização i++.
		for (var i = 0; i < pos.length; i++) {
		
			// Repete o bloco: inicialização var j = 0, condição j < pos.length e atualização j++.
			for (var j = 0; j < pos.length; j++) {
			
				// Define row: pos[i]
				var row = pos[i];
				// Define col: pos[j]
				var col = pos[j];
				
				// Verifica this.modules[row][col] !== null; executa este ramo somente se a condição for verdadeira.
				if (this.modules[row][col] !== null) {
					// Avança para a próxima iteração do laço.
					continue;
				}
				
				// Repete o bloco: inicialização var r = -2, condição r <= 2 e atualização r++.
				for (var r = -2; r <= 2; r++) {
				
					// Repete o bloco: inicialização var c = -2, condição c <= 2 e atualização c++.
					for (var c = -2; c <= 2; c++) {
					
						// Verifica Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0); executa este ramo somente se a condição for verdadeira.
						if (Math.abs(r) === 2 || 
                            Math.abs(c) === 2 ||
                            (r === 0 && c === 0) ) {
							// Atualiza this.modules[row + r][col + c] (=) com true.
							this.modules[row + r][col + c] = true;
						} else {
							// Atualiza this.modules[row + r][col + c] (=) com false.
							this.modules[row + r][col + c] = false;
						}
					}
				}
			}
		}
	},
	
	setupTypeNumber : function(test) {
	
		// Define bits: chama QRUtil.getBCHTypeNumber com this.typeNumber
		var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
        // Define mod: sem valor inicial
        var mod;
	
		// Repete o bloco: inicialização var i = 0, condição i < 18 e atualização i++.
		for (var i = 0; i < 18; i++) {
			// Atualiza mod (=) com (!test && ( (bits >> i) & 1) === 1).
			mod = (!test && ( (bits >> i) & 1) === 1);
			// Atualiza this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] (=) com mod.
			this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
		}
	
		// Repete o bloco: inicialização var x = 0, condição x < 18 e atualização x++.
		for (var x = 0; x < 18; x++) {
			// Atualiza mod (=) com (!test && ( (bits >> x) & 1) === 1).
			mod = (!test && ( (bits >> x) & 1) === 1);
			// Atualiza this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] (=) com mod.
			this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
		}
	},
	
	setupTypeInfo : function(test, maskPattern) {
	
		// Define data: avalia (this.errorCorrectLevel << 3) | maskPattern
		var data = (this.errorCorrectLevel << 3) | maskPattern;
		// Define bits: chama QRUtil.getBCHTypeInfo com data
		var bits = QRUtil.getBCHTypeInfo(data);
        // Define mod: sem valor inicial
        var mod;
	
		// vertical		
		// Repete o bloco: inicialização var v = 0, condição v < 15 e atualização v++.
		for (var v = 0; v < 15; v++) {
	
			// Atualiza mod (=) com (!test && ( (bits >> v) & 1) === 1).
			mod = (!test && ( (bits >> v) & 1) === 1);
	
			// Verifica v < 6; executa este ramo somente se a condição for verdadeira.
			if (v < 6) {
				// Atualiza this.modules[v][8] (=) com mod.
				this.modules[v][8] = mod;
			} else if (v < 8) {
				// Atualiza this.modules[v + 1][8] (=) com mod.
				this.modules[v + 1][8] = mod;
			} else {
				// Atualiza this.modules[this.moduleCount - 15 + v][8] (=) com mod.
				this.modules[this.moduleCount - 15 + v][8] = mod;
			}
		}
	
		// horizontal
		// Repete o bloco: inicialização var h = 0, condição h < 15 e atualização h++.
		for (var h = 0; h < 15; h++) {
	
			// Atualiza mod (=) com (!test && ( (bits >> h) & 1) === 1).
			mod = (!test && ( (bits >> h) & 1) === 1);
			
			// Verifica h < 8; executa este ramo somente se a condição for verdadeira.
			if (h < 8) {
				// Atualiza this.modules[8][this.moduleCount - h - 1] (=) com mod.
				this.modules[8][this.moduleCount - h - 1] = mod;
			} else if (h < 9) {
				// Atualiza this.modules[8][15 - h - 1 + 1] (=) com mod.
				this.modules[8][15 - h - 1 + 1] = mod;
			} else {
				// Atualiza this.modules[8][15 - h - 1] (=) com mod.
				this.modules[8][15 - h - 1] = mod;
			}
		}
	
		// fixed module
		// Atualiza this.modules[this.moduleCount - 8][8] (=) com (!test).
		this.modules[this.moduleCount - 8][8] = (!test);
	
	},
	
	mapData : function(data, maskPattern) {
		
		// Define inc: -1
		var inc = -1;
		// Define row: avalia this.moduleCount - 1
		var row = this.moduleCount - 1;
		// Define bitIndex: 7
		var bitIndex = 7;
		// Define byteIndex: 0
		var byteIndex = 0;
		
		// Repete o bloco: inicialização var col = this.moduleCount - 1, condição col > 0 e atualização col -= 2.
		for (var col = this.moduleCount - 1; col > 0; col -= 2) {
	
			// Verifica col === 6; executa este ramo somente se a condição for verdadeira.
			if (col === 6) col--;
	
			// Controla a repetição pela condição true.
			while (true) {
	
				// Repete o bloco: inicialização var c = 0, condição c < 2 e atualização c++.
				for (var c = 0; c < 2; c++) {
					
					// Verifica this.modules[row][col - c] === null; executa este ramo somente se a condição for verdadeira.
					if (this.modules[row][col - c] === null) {
						
						// Define dark: false
						var dark = false;
	
						// Verifica byteIndex < data.length; executa este ramo somente se a condição for verdadeira.
						if (byteIndex < data.length) {
							// Atualiza dark (=) com ( ( (data[byteIndex] >>> bitIndex) & 1) === 1).
							dark = ( ( (data[byteIndex] >>> bitIndex) & 1) === 1);
						}
	
						// Define mask: chama QRUtil.getMask com maskPattern, row, col - c
						var mask = QRUtil.getMask(maskPattern, row, col - c);
	
						// Verifica mask; executa este ramo somente se a condição for verdadeira.
						if (mask) {
							// Atualiza dark (=) com !dark.
							dark = !dark;
						}
						
						// Atualiza this.modules[row][col - c] (=) com dark.
						this.modules[row][col - c] = dark;
						// Nesta etapa, bitIndex--.
						bitIndex--;
	
						// Verifica bitIndex === -1; executa este ramo somente se a condição for verdadeira.
						if (bitIndex === -1) {
							// Nesta etapa, byteIndex++.
							byteIndex++;
							// Atualiza bitIndex (=) com 7.
							bitIndex = 7;
						}
					}
				}
								
				// Atualiza row (+=) com inc.
				row += inc;
	
				// Verifica row < 0 || this.moduleCount <= row; executa este ramo somente se a condição for verdadeira.
				if (row < 0 || this.moduleCount <= row) {
					// Atualiza row (-=) com inc.
					row -= inc;
					// Atualiza inc (=) com -inc.
					inc = -inc;
					// Interrompe o laço ou a seleção atual.
					break;
				}
			}
		}
		
	}

};

// Atualiza QRCode.PAD0 (=) com 0xEC.
QRCode.PAD0 = 0xEC;
// Atualiza QRCode.PAD1 (=) com 0x11.
QRCode.PAD1 = 0x11;

// Atualiza QRCode.createData (=) com define uma função executada quando chamada.
QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
	
	// Define rsBlocks: chama QRRSBlock.getRSBlocks com typeNumber, errorCorrectLevel
	var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
	
	// Define buffer: new QRBitBuffer()
	var buffer = new QRBitBuffer();
	
	// Repete o bloco: inicialização var i = 0, condição i < dataList.length e atualização i++.
	for (var i = 0; i < dataList.length; i++) {
		// Define data: dataList[i]
		var data = dataList[i];
		// Nesta etapa, chama buffer.put com data.mode, 4.
		buffer.put(data.mode, 4);
		// Nesta etapa, chama buffer.put com data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber).
		buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
		// Nesta etapa, chama data.write com buffer.
		data.write(buffer);
	}

	// calc num max data.
	// Define totalDataCount: 0
	var totalDataCount = 0;
	// Repete o bloco: inicialização var x = 0, condição x < rsBlocks.length e atualização x++.
	for (var x = 0; x < rsBlocks.length; x++) {
		// Atualiza totalDataCount (+=) com rsBlocks[x].dataCount.
		totalDataCount += rsBlocks[x].dataCount;
	}

	// Verifica buffer.getLengthInBits() > totalDataCount * 8; executa este ramo somente se a condição for verdadeira.
	if (buffer.getLengthInBits() > totalDataCount * 8) {
		// Interrompe o fluxo lançando new Error("code length overflow. (" + buffer.getLengthInBits() + ">" + totalDataCount * 8 + ")").
		throw new Error("code length overflow. (" + 
            buffer.getLengthInBits() + 
            ">" +  
            totalDataCount * 8 + 
            ")");
	}

	// end code
	// Verifica buffer.getLengthInBits() + 4 <= totalDataCount * 8; executa este ramo somente se a condição for verdadeira.
	if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
		// Nesta etapa, chama buffer.put com 0, 4.
		buffer.put(0, 4);
	}

	// padding
	// Controla a repetição pela condição buffer.getLengthInBits() % 8 !== 0.
	while (buffer.getLengthInBits() % 8 !== 0) {
		// Nesta etapa, chama buffer.putBit com false.
		buffer.putBit(false);
	}

	// padding
	// Controla a repetição pela condição true.
	while (true) {
		
		// Verifica buffer.getLengthInBits() >= totalDataCount * 8; executa este ramo somente se a condição for verdadeira.
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			// Interrompe o laço ou a seleção atual.
			break;
		}
		// Nesta etapa, chama buffer.put com QRCode.PAD0, 8.
		buffer.put(QRCode.PAD0, 8);
		
		// Verifica buffer.getLengthInBits() >= totalDataCount * 8; executa este ramo somente se a condição for verdadeira.
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			// Interrompe o laço ou a seleção atual.
			break;
		}
		// Nesta etapa, chama buffer.put com QRCode.PAD1, 8.
		buffer.put(QRCode.PAD1, 8);
	}

	// Encerra a função e devolve o resultado de chama QRCode.createBytes com buffer, rsBlocks.
	return QRCode.createBytes(buffer, rsBlocks);
};

// Atualiza QRCode.createBytes (=) com define uma função executada quando chamada.
QRCode.createBytes = function(buffer, rsBlocks) {

	// Define offset: 0
	var offset = 0;
	
	// Define maxDcCount: 0
	var maxDcCount = 0;
	// Define maxEcCount: 0
	var maxEcCount = 0;
	
	// Define dcdata: new Array(rsBlocks.length)
	var dcdata = new Array(rsBlocks.length);
	// Define ecdata: new Array(rsBlocks.length)
	var ecdata = new Array(rsBlocks.length);
	
	// Repete o bloco: inicialização var r = 0, condição r < rsBlocks.length e atualização r++.
	for (var r = 0; r < rsBlocks.length; r++) {

		// Define dcCount: rsBlocks[r].dataCount
		var dcCount = rsBlocks[r].dataCount;
		// Define ecCount: avalia rsBlocks[r].totalCount - dcCount
		var ecCount = rsBlocks[r].totalCount - dcCount;

		// Atualiza maxDcCount (=) com chama Math.max com maxDcCount, dcCount.
		maxDcCount = Math.max(maxDcCount, dcCount);
		// Atualiza maxEcCount (=) com chama Math.max com maxEcCount, ecCount.
		maxEcCount = Math.max(maxEcCount, ecCount);
		
		// Atualiza dcdata[r] (=) com new Array(dcCount).
		dcdata[r] = new Array(dcCount);
		
		// Repete o bloco: inicialização var i = 0, condição i < dcdata[r].length e atualização i++.
		for (var i = 0; i < dcdata[r].length; i++) {
			// Atualiza dcdata[r][i] (=) com avalia 0xff & buffer.buffer[i + offset].
			dcdata[r][i] = 0xff & buffer.buffer[i + offset];
		}
		// Atualiza offset (+=) com dcCount.
		offset += dcCount;
		
		// Define rsPoly: chama QRUtil.getErrorCorrectPolynomial com ecCount
		var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
		// Define rawPoly: new QRPolynomial(dcdata[r], rsPoly.getLength() - 1)
		var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);

		// Define modPoly: chama rawPoly.mod com rsPoly
		var modPoly = rawPoly.mod(rsPoly);
		// Atualiza ecdata[r] (=) com new Array(rsPoly.getLength() - 1).
		ecdata[r] = new Array(rsPoly.getLength() - 1);
		// Repete o bloco: inicialização var x = 0, condição x < ecdata[r].length e atualização x++.
		for (var x = 0; x < ecdata[r].length; x++) {
            // Define modIndex: avalia x + modPoly.getLength() - ecdata[r].length
            var modIndex = x + modPoly.getLength() - ecdata[r].length;
			// Atualiza ecdata[r][x] (=) com (modIndex >= 0)? modPoly.get(modIndex) : 0.
			ecdata[r][x] = (modIndex >= 0)? modPoly.get(modIndex) : 0;
		}

	}
	
	// Define totalCodeCount: 0
	var totalCodeCount = 0;
	// Repete o bloco: inicialização var y = 0, condição y < rsBlocks.length e atualização y++.
	for (var y = 0; y < rsBlocks.length; y++) {
		// Atualiza totalCodeCount (+=) com rsBlocks[y].totalCount.
		totalCodeCount += rsBlocks[y].totalCount;
	}

	// Define data: new Array(totalCodeCount)
	var data = new Array(totalCodeCount);
	// Define index: 0
	var index = 0;

	// Repete o bloco: inicialização var z = 0, condição z < maxDcCount e atualização z++.
	for (var z = 0; z < maxDcCount; z++) {
		// Repete o bloco: inicialização var s = 0, condição s < rsBlocks.length e atualização s++.
		for (var s = 0; s < rsBlocks.length; s++) {
			// Verifica z < dcdata[s].length; executa este ramo somente se a condição for verdadeira.
			if (z < dcdata[s].length) {
				// Atualiza data[index++] (=) com dcdata[s][z].
				data[index++] = dcdata[s][z];
			}
		}
	}

	// Repete o bloco: inicialização var xx = 0, condição xx < maxEcCount e atualização xx++.
	for (var xx = 0; xx < maxEcCount; xx++) {
		// Repete o bloco: inicialização var t = 0, condição t < rsBlocks.length e atualização t++.
		for (var t = 0; t < rsBlocks.length; t++) {
			// Verifica xx < ecdata[t].length; executa este ramo somente se a condição for verdadeira.
			if (xx < ecdata[t].length) {
				// Atualiza data[index++] (=) com ecdata[t][xx].
				data[index++] = ecdata[t][xx];
			}
		}
	}

	// Encerra a função e devolve o resultado de data.
	return data;

};

// Atualiza module.exports (=) com QRCode.
module.exports = QRCode;

}
    };
    // Define cache: monta um objeto com 
    const cache = {};
    // Define carregar; recebe nome e executa as etapas abaixo.
    function carregar(nome) {
        // Atualiza nome (=) com substitui trechos do texto com /^\.\//, "".
        nome = nome.replace(/^\.\//, "");
        // Verifica !cache[nome]; executa este ramo somente se a condição for verdadeira.
        if (!cache[nome]) {
            // Define modulo: monta um objeto com exports
            const modulo = { exports: {} };
            // Atualiza cache[nome] (=) com modulo.
            cache[nome] = modulo;
            // Nesta etapa, chama modulos[nome] com modulo, modulo.exports, carregar.
            modulos[nome](modulo, modulo.exports, carregar);
        }
        // Encerra a função e devolve o resultado de cache[nome].exports.
        return cache[nome].exports;
    }
    // Atualiza window.QRCodeEventHub (=) com chama carregar com "index".
    window.QRCodeEventHub = carregar("index");
})();
