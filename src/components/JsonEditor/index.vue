<template>
  <div class="json-editor" :class="{ disabled }">
    <textarea ref="textarea" rows="2" :disabled="disabled"></textarea>
  </div>
</template>

<script>
import CodeMirror from "codemirror";
import "codemirror/addon/lint/lint.css";
import "codemirror/lib/codemirror.css";
require("script-loader!jsonlint");
import "codemirror/mode/javascript/javascript";
import "codemirror/addon/lint/lint";
import "codemirror/addon/lint/json-lint";

export default {
  name: "JsonEditor",
  props: {
    value: {},
    disabled: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      jsonEditor: false
    };
  },
  computed: {
    jsonString: {
      get: function() {
        return this.value;
      },
      set: function(val) {
        this.$emit("input", val);
      }
    }
  },
  // watch: {
  // 	value(value) {
  // 		console.log(value);
  // 		const editorValue = JSON.parse(this.jsonEditor.getValue());
  // 		if (value !== editorValue) {
  // 			this.jsonEditor.setValue(JSON.stringify(this.value, null, 2));
  // 		}
  // 	}
  // },
  mounted() {
    this.jsonEditor = CodeMirror.fromTextArea(this.$refs.textarea, {
      lineNumbers: true,
      mode: "application/json",
      gutters: ["CodeMirror-lint-markers"],
      readOnly: this.disabled,
      lineWrapping: true,
      // theme: 'rubyblue',
      lint: true
    });
    this.jsonEditor.setValue(JSON.stringify(this.value, null, 2));
    this.jsonEditor.on("change", cm => {
      console.log(cm.getValue());
      console.log(typeof cm.getValue());
      try {
        this.$emit("changed", JSON.parse(cm.getValue()));
        this.$emit("input", JSON.parse(cm.getValue()));
      } catch (error) {
        this.$emit("changed", cm.getValue());
        this.$emit("input", cm.getValue());
      }
    });
  },
  methods: {
    getValue() {
      return this.jsonEditor.getValue();
    }
  }
};
</script>
<style lang="scss" scoped>
.json-editor ::v-deep {
  height: 100%;
  border: 1px solid #eee;
  position: relative;
  .CodeMirror {
    height: auto;
    min-height: 100px;
    max-height: 200px;
  }
  .CodeMirror-scroll {
    min-height: 100px;
    max-height: 200px;
  }
  .cm-s-rubyblue span.cm-string {
    color: #f08047;
  }
}
.CodeMirror-wrap pre.CodeMirror-line,
.CodeMirror-wrap pre.CodeMirror-line-like {
  line-height: 22px;
  font-size: 12px;
}
.addbtn {
  margin-bottom: 15px;
  margin-left: 30px;
}

.json-editor.disabled::after {
  content: "";
  position: absolute;
  z-index: 4;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.03);
  cursor: not-allowed;
}
</style>
