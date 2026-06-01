# space-comm-uploadfile组件

```javascript
npm install --save space-comm-uploadfile
```
```javascript
import uploadApi from '@/api/componentTest/upload'
import {Uploader} from "space-comm-uploadfile"

this.uploader = new Uploader({
	appKey: "F004",
	projectCode: "ZH_00001_XM_00000001",
	tenementCode: "ZH_00001", 
	chunkSize: 50,   // 不建议填写
	sliceInfo: (send) => uploadApi.sliceInfo(send),
	sliceUpload: (send) => uploadApi.sliceUpload(send),
	objectsUpload: (send) => uploadApi.objectsUpload(send),
	sliceMerge: (send) => uploadApi.sliceMerge(send),
	sliceLink: (send) => uploadApi.sliceLink(send),
});

```

**参数说明**

|  **参数**  |  **类型**  |  **是否必填**  |  **说明**  |
| --- | --- | --- | --- |
|  paramVeri  |  boolean  |  非必填  |  参数校验，默认为true，开启校验；若为false，则不校验appKey、projectCode、tenementCode；若不校验参数，则header中需上送Parkid 项目编码，Appid 子服务编号 ，Tenementcode 租户编码  |
|  appKey  |  String  |  非必填  |  子服务编号，建议上传，开启参数校验时，若不传则默认为G000,公共通用  |
|  projectCode  |  String  |  必填  |  项目编号,例如：ZH\_00001\_XM\_00000001  |
|  tenementCode  |  String  |  非必填  |  租户编号，若不传则取项目编码前8位，例如：ZH\_00001  |
|  chunkSize  |  Number  |  非必填  |  文件限制大小，大于defaultSize将分片，单位（M）,例如：50  |
|  retryTimes  |  Number  |  非必填  |  重试次数，分片上传重试次数，1~3之间  |
|  fileType  |  String  |  非必填  |  支持文件类型，逗号分隔，不区分大小写，例如：“doc,png,jpg”  |
|  sliceInfo  |  Function  |  必填  |  获取分片信息API接口 uploadApi.sliceInfo(send)  |
|  sliceUpload  |  Function  |  必填  |  上传分片API接口 uploadApi.sliceUpload(send)  |
|  sliceMerge  |  Function  |  必填  |  合并分片API接口 uploadApi.sliceMerge(send)  |
|  objectsUpload  |  Function  |  必填  |  上传文件API接口 uploadApi.objectsUpload(send)  |
|  sliceLink  |  Function  |  必填  |  查询合并后的文件对象信息API接口 uploadApi.sliceLink(send)  |

```javascript
this.uploader
	.start(params.file, (e) => {
		this.progress = e.progress;
		this.status = e.status;
		this.md5 = e.md5;
		if (e.file) {
			this.linkUrlS = e.file.linkUrl;
			console.log("e:", e);
		}
	})
	.then(
		(res) => {
			this.linkUrl = res.file.linkUrl;
			console.log("res:", res);
		},
		(res) => {
			console.log("errr:", res);
			this.message = res.message;
		}
	);

```

callback 回调函数说明

|  **参数**  |  **类型**  |  **是否必返**  |  **说明**  |
| --- | --- | --- | --- |
|  status  |  int  |  是  |  状态：1:计算文件MD5中 2:获取分片信息， 3: 上传中， 4：上传失败， 5：合并分片中，6：合并分片完成，上传成功; progress:状态，0-100， 当状态=100时，分片上传完成，进入合并分片状态中  |
|  md5  |  string  |  状态 \>1时返回  |  文件MD5的值  |
|  file  |  Object  |  条件返回  |  status=6 时返回，  |
|  file.linkUrl  |  String  |  file存在时返回  |  文件URL  |

```javascript
this.uploader.stopUpload()
//执行后无返回参数

```