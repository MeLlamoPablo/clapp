const expect = require('expect.js');
const Clapp = require('../lib');

describe('global flags with a case-insensitive command', function(){
	let app, reply, executed;

	beforeEach(function(){
		executed = false;
		reply = undefined;
		app = new Clapp.App({
			name: 'example', desc: 'app description', prefix: '!prefix', version: '1.2.3',
			onReply: function(message) { reply = message; },
			commands: [new Clapp.Command({
				name: 'Hello', desc: 'command description', caseSensitive: false,
				fn: function() { executed = true; }
			})]
		});
	});

	it('shows app help without a command name', function(){
		app.parseInput('!prefix --help');
		expect(reply).to.contain('app description');
		expect(executed).to.be(false);
	});

	it('shows the version without a command name', function(){
		app.parseInput('!prefix --version');
		expect(reply).to.be('v1.2.3');
		expect(executed).to.be(false);
	});

	it('reports an unknown numeric command', function(){
		app.parseInput('!prefix 123');
		expect(reply).to.contain('unknown command 123');
	});

	it('still looks up mixed-case commands for help and execution', function(){
		app.parseInput('!prefix hELLo --help');
		expect(reply).to.contain('command description');
		expect(reply).not.to.contain('app description');
		expect(executed).to.be(false);
		app.parseInput('!prefix hELLo');
		expect(executed).to.be(true);
	});
});
