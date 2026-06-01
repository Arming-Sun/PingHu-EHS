<template>
  <el-date-picker
    v-model="dataRange"
    type="daterange"
    align="right"
    prefix-icon="el-icon-time"
    class="file-input file-date"
    unlink-panels
    range-separator="至"
    start-placeholder="开始日期"
    end-placeholder="结束日期"
    value-format="yyyy-MM-dd"
    :picker-options="pickerOptions"
    @change="selectDate"
  ></el-date-picker>
</template>

<script>
export default {
  props: {
    value: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      dataRange: [],
      pickerOptions: {
        firstDayOfWeek: 1,
        shortcuts: [
          {
            text: "今天",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime());
              picker.$emit("pick", [start, end]);
            }
          },
          {
            text: "上周",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(
                start.getTime() - 3600 * 1000 * 24 * (end.getDay() - 1 + 7)
              );
              end.setTime(start.getTime() - 3600 * 1000 * 24 * -6);
              picker.$emit("pick", [start, end]);
            }
          },
          {
            text: "本周",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(
                start.getTime() - 3600 * 1000 * 24 * (end.getDay() - 1)
              );
              picker.$emit("pick", [start, end]);
            }
          },
          {
            text: "上月",
            onClick(picker) {
              const nowdays = new Date();
              const Year = nowdays.getFullYear();
              const Month = nowdays.getMonth();
              const time = `${
                Month == 0
                  ? new Date().getFullYear() - 1
                  : new Date().getFullYear()
              }/${Month == 0 ? 12 : Month}`;
              const start = new Date(`${time}/01'`);

              const endDay = new Date(Year, Month, 0).getDate();
              const end = new Date(`${time}/${endDay}`);
              console.log(Month, time, `${time}/${endDay}`);
              picker.$emit("pick", [start, end]);
            }
          },
          {
            text: "本月",
            onClick(picker) {
              const end = new Date();
              const start = new Date(
                `${new Date().getFullYear()}'/${new Date().getMonth() + 1}/01'`
              );
              picker.$emit("pick", [start, end]);
            }
          }
        ]
      }
    };
  },
  watch: {
    value(val) {
      this.dataRange = val;
    }
  },
  methods: {
    selectDate(val) {
      this.$emit("select-date", val);
    }
  }
};
</script>

<style lang="scss" scoped>
.file-input.file-date {
  width: 250px;
}
</style>
